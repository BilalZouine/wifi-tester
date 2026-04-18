import { formatMbpsValue } from '../lib/formatThroughput';
import {
  speedGaugePercent,
  speedQuality,
  type SpeedQuality,
} from '../lib/speedQuality';
import styles from './MetricPanel.module.css';

type MetricPanelProps = {
  label: string;
  /** Measured throughput in Mbps; `null` before a run. */
  mbps: number | null;
  actionLabel: string;
  busyLabel: string;
  busy: boolean;
  disabled: boolean;
  variant: 'primary' | 'secondary';
  onAction: () => void;
};

function qualityClass(q: SpeedQuality): string {
  switch (q) {
    case 'success':
      return styles.qualSuccess;
    case 'warning':
      return styles.qualWarning;
    default:
      return styles.qualError;
  }
}

function gaugeFillClass(q: SpeedQuality): string {
  switch (q) {
    case 'success':
      return styles.gaugeFillSuccess;
    case 'warning':
      return styles.gaugeFillWarning;
    default:
      return styles.gaugeFillError;
  }
}

export function MetricPanel({
  label,
  mbps,
  actionLabel,
  busyLabel,
  busy,
  disabled,
  variant,
  onAction,
}: MetricPanelProps) {
  const btnClass =
    variant === 'primary' ? styles.btn : `${styles.btn} ${styles.btnSecondary}`;
  const hasValue = mbps !== null && Number.isFinite(mbps);
  const q = hasValue ? speedQuality(mbps) : null;
  const pct = hasValue ? speedGaugePercent(mbps) : 0;

  return (
    <div className={styles.metric}>
      <span className={styles.metricLabel}>{label}</span>
      <span
        className={`${styles.metricValue} ${hasValue && q ? qualityClass(q) : ''}`}
      >
        {hasValue ? `${formatMbpsValue(mbps)} Mbps` : '—'}
      </span>

      {hasValue && q ? (
        <div className={styles.gauge} aria-hidden>
          <div className={styles.gaugeTrack}>
            <div
              className={`${styles.gaugeFill} ${gaugeFillClass(q)}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      ) : (
        <div className={styles.gaugePlaceholder} aria-hidden />
      )}

      <button
        type="button"
        className={btnClass}
        onClick={onAction}
        disabled={disabled}
      >
        {busy ? busyLabel : actionLabel}
      </button>
    </div>
  );
}
