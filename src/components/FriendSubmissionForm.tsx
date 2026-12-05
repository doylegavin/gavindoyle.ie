'use client';

import { useState } from 'react';

const MAX_PHOTOS = 3;
const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.8;
/** Keep the request well under Vercel's ~4.5MB function body limit. */
const MAX_TOTAL_BYTES = 3.8 * 1024 * 1024;

interface CompressedPhoto {
  name: string;
  dataUrl: string;
}

/** Downscale and recompress a photo in the browser so uploads stay small. */
async function compressImage(file: File): Promise<CompressedPhoto> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return {
    name: file.name.replace(/\.[^.]+$/, '') + '.jpg',
    dataUrl: canvas.toDataURL('image/jpeg', JPEG_QUALITY),
  };
}

export default function FriendSubmissionForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [fileNames, setFileNames] = useState<string[]>([]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const files = (data.getAll('photos') as File[]).filter((f) => f && f.size > 0);
    if (files.length > MAX_PHOTOS) {
      setError(`No more than ${MAX_PHOTOS} photos.`);
      setStatus('error');
      return;
    }
    const badType = files.find((f) => !f.type.startsWith('image/'));
    if (badType) {
      setError(`${badType.name} isn't an image.`);
      setStatus('error');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      const photos: CompressedPhoto[] = [];
      for (const f of files) {
        photos.push(await compressImage(f));
      }
      const totalBytes = photos.reduce((n, p) => n + p.dataUrl.length, 0);
      if (totalBytes > MAX_TOTAL_BYTES) {
        throw new Error('Photos are too large even after compression. Try fewer or smaller photos.');
      }

      const res = await fetch('/api/friend-submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          caption: data.get('caption'),
          consent: data.get('consent') === 'on',
          website: data.get('website'), // honeypot
          photos,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Something went wrong. Try again, or just text me.');
      }
      setStatus('sent');
      form.reset();
      setFileNames([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="friend-form friend-form-done">
        <p>
          <strong>Got it.</strong> Your memory is on its way to Gavin. If it&apos;s any good,
          you&apos;ll see yourself up there soon.
        </p>
      </div>
    );
  }

  return (
    <form className="friend-form" onSubmit={handleSubmit}>
      {/* Honeypot: humans never see or fill this */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="friend-form-hp"
      />

      <label>
        Name
        <input type="text" name="name" required maxLength={100} placeholder="Who are you?" />
      </label>

      <label>
        Email
        <input type="email" name="email" required maxLength={200} placeholder="So I can verify it's really you" />
      </label>

      <label>
        The memory
        <textarea
          name="caption"
          required
          maxLength={1000}
          rows={4}
          placeholder="The caption you want under your photo. Make it good."
        />
      </label>

      <label>
        Photos (up to 3)
        <input
          type="file"
          name="photos"
          accept="image/*"
          multiple
          onChange={(e) =>
            setFileNames(Array.from(e.currentTarget.files ?? []).map((f) => f.name))
          }
        />
        {fileNames.length > 0 && <span className="friend-form-files">{fileNames.join(', ')}</span>}
      </label>

      <label className="friend-form-consent">
        <input type="checkbox" name="consent" required />
        <span>
          I&apos;m happy to appear on gavindoyle.ie, and anyone else in these photos is happy
          too.
        </span>
      </label>

      <button type="submit" disabled={status === 'sending'} className="bb-btn bb-btn-play">
        {status === 'sending' ? 'Sending…' : 'Submit for Review'}
      </button>

      {status === 'error' && <p className="friend-form-error">{error}</p>}
    </form>
  );
}
