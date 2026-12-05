import { NextResponse } from 'next/server';

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // per photo, after client compression
const TO_EMAIL = 'doyle.d.gavin@gmail.com';

interface Photo {
  name: string;
  dataUrl: string;
}

export async function POST(req: Request) {
  let body: {
    name?: string;
    email?: string;
    caption?: string;
    consent?: boolean;
    website?: string;
    photos?: Photo[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend success, send nothing.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? '').toString().trim().slice(0, 100);
  const email = (body.email ?? '').toString().trim().slice(0, 200);
  const caption = (body.caption ?? '').toString().trim().slice(0, 1000);
  const photos = Array.isArray(body.photos) ? body.photos.slice(0, MAX_PHOTOS) : [];

  if (!name || !caption || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Name, valid email and a caption are required.' }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: 'The consent box is required.' }, { status: 400 });
  }

  const attachments: { filename: string; content: string }[] = [];
  for (const p of photos) {
    const match = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(p?.dataUrl ?? '');
    if (!match) {
      return NextResponse.json({ error: 'Photos must be images.' }, { status: 400 });
    }
    const base64 = match[2];
    if (base64.length > (MAX_PHOTO_BYTES * 4) / 3) {
      return NextResponse.json({ error: 'A photo is too large.' }, { status: 400 });
    }
    attachments.push({
      filename: (p.name || 'photo.jpg').replace(/[^\w.-]/g, '_').slice(0, 80),
      content: base64,
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'The form is not wired up yet (no email key configured). Text Gavin instead.' },
      { status: 503 }
    );
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Friends Page <onboarding@resend.dev>',
      to: [TO_EMAIL],
      reply_to: email,
      subject: `Friends page submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nCaption:\n${caption}\n\nPhotos attached: ${attachments.length}\nConsent given: yes\n\nAdd the keepers to src/data/friends.ts.`,
      attachments,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('Resend error', res.status, detail);
    return NextResponse.json({ error: 'Could not send. Try again later.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
