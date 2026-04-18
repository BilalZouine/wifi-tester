export type SpeedQuality = 'success' | 'warning' | 'error';

/** Mbps thresholds: good / medium / weak (tune for your network expectations). */
const GOOD_MIN_MBPS = 50;
const OK_MIN_MBPS = 15;

export function speedQuality(mbps: number): SpeedQuality {
  if (mbps >= GOOD_MIN_MBPS) return 'success';
  if (mbps >= OK_MIN_MBPS) return 'warning';
  return 'error';
}

/** 0–100 for a linear gauge (caps at 100 Mbps = full bar). */
export function speedGaugePercent(mbps: number): number {
  return Math.min(100, Math.max(0, (mbps / 100) * 100));
}
