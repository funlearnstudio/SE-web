import { createHash } from 'node:crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const version = '0.10.4';
const name = 'se-web-compiler-' + version + '.mjs';
const base = 'https://github.com/funlearnstudio/SE/releases/download/v' + version + '/';

// Only an official, version-pinned compiler asset is served here. Source code is
// never sent to this route; it is compiled inside the visitor's Web Worker.
export async function GET() {
  try {
    const [asset, sums] = await Promise.all([
      fetch(base + name, { next: { revalidate: 3600 } }),
      fetch(base + 'SHA256SUMS.txt', { next: { revalidate: 3600 } })
    ]);
    if (!asset.ok || !sums.ok) throw new Error('Compiler release is unavailable.');
    const data = new Uint8Array(await asset.arrayBuffer());
    if (data.length > 4_000_000) throw new Error('Compiler asset exceeds the response size limit.');
    const checksums = await sums.text();
    const expected = checksums.split(/\r?\n/).map(line => line.trim().split(/\s+/)).find(parts => parts[1]?.replace(/^\*/, '') === name)?.[0];
    if (!expected || createHash('sha256').update(data).digest('hex') !== expected.toLowerCase()) throw new Error('Compiler checksum verification failed.');
    return new Response(data, { headers: {
      'Content-Type': 'text/javascript; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff'
    } });
  } catch {
    return new Response('throw new Error("SE Web compiler asset unavailable or checksum verification failed.");', {status:503, headers:{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-store'}});
  }
}
