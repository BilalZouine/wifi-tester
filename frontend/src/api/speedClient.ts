import { apiUrl } from '../config/api.config';

/** Web Crypto API limit per `getRandomValues` call (see spec). */
const RANDOM_VALUES_MAX = 65536;

function fillRandomBytes(buf: Uint8Array): void {
  for (let offset = 0; offset < buf.byteLength; offset += RANDOM_VALUES_MAX) {
    const end = Math.min(offset + RANDOM_VALUES_MAX, buf.byteLength);
    crypto.getRandomValues(buf.subarray(offset, end));
  }
}

export type TimedResult = {
  bytes: number;
  seconds: number;
};

/**
 * Downloads a test payload and returns bytes + elapsed seconds (client-side).
 */
export async function downloadSpeedSample(mb: number): Promise<TimedResult> {
  const url = apiUrl(
    `/api/speed/download?mb=${encodeURIComponent(String(mb))}`,
  );
  const t0 = performance.now();
  const res = await fetch(url, { method: 'GET', cache: 'no-store' });
  if (!res.ok) throw new Error(`Download failed: HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const t1 = performance.now();
  return {
    bytes: buf.byteLength,
    seconds: (t1 - t0) / 1000,
  };
}

/**
 * Uploads random bytes and returns size + elapsed seconds (client-side).
 */
export async function uploadSpeedSample(mb: number): Promise<TimedResult> {
  const size = Math.floor(mb * 1024 * 1024);
  const payload = new Uint8Array(size);
  fillRandomBytes(payload);
  const url = apiUrl('/api/speed/upload');
  const t0 = performance.now();
  const res = await fetch(url, {
    method: 'POST',
    body: payload,
    headers: { 'Content-Type': 'application/octet-stream' },
  });
  if (!res.ok) throw new Error(`Upload failed: HTTP ${res.status}`);
  await res.json();
  const t1 = performance.now();
  return {
    bytes: size,
    seconds: (t1 - t0) / 1000,
  };
}
