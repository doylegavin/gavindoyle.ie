import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

/**
 * Local-only photo picker: every image in /public/images as thumbnails with
 * filenames, grouped by folder, so Gavin can choose hero photos.
 * Not built in production.
 */
export const dynamic = 'force-dynamic';

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

function collect(dir: string, rel = ''): Record<string, string[]> {
  const groups: Record<string, string[]> = {};
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries
    .filter((e) => e.isFile() && IMAGE_EXT.test(e.name))
    .map((e) => path.posix.join(rel, e.name));
  if (here.length) groups[rel || '(root)'] = here;
  for (const e of entries.filter((e) => e.isDirectory())) {
    Object.assign(groups, collect(path.join(dir, e.name), path.posix.join(rel, e.name)));
  }
  return groups;
}

export default function DevPhotosPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  const groups = collect(path.join(process.cwd(), 'public', 'images'));

  return (
    <main style={{ background: '#141414', color: '#fff', padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Photo picker (local only)</h1>
      <p style={{ color: '#aaa' }}>
        Pick hero photos, then tell Claude the filenames. Paths are relative to /images.
      </p>
      {Object.entries(groups).map(([folder, files]) => (
        <section key={folder}>
          <h2 style={{ borderBottom: '1px solid #333', paddingBottom: 6, marginTop: 36 }}>
            {folder} <span style={{ color: '#777', fontSize: '0.8em' }}>({files.length})</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
            {files.map((f) => (
              <figure key={f} style={{ margin: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/${f}`}
                  alt={f}
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: 4, background: '#222' }}
                />
                <figcaption style={{ fontSize: 11, color: '#bbb', wordBreak: 'break-all', padding: '4px 0 0' }}>
                  {f}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
