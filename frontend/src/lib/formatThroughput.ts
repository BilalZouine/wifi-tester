/** Raw Mbps from measured bytes and duration. */
export function megabitsFromSample(
  bytes: number,
  seconds: number,
): number | null {
  if (seconds <= 0 || !Number.isFinite(seconds)) return null;
  return (bytes * 8) / seconds / 1_000_000;
}

export function formatMbpsValue(mbps: number): string {
  if (mbps >= 100) return mbps.toFixed(0);
  if (mbps >= 10) return mbps.toFixed(1);
  return mbps.toFixed(2);
}

/** Formats throughput as megabits per second for display. */
export function formatMegabitsPerSecond(
  bytes: number,
  seconds: number,
): string {
  const mbps = megabitsFromSample(bytes, seconds);
  if (mbps === null) return '—';
  return formatMbpsValue(mbps);
}
