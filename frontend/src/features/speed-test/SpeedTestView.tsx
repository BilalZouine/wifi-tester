import {
  UI_MAX_PAYLOAD_MB,
  UI_MIN_PAYLOAD_MB,
} from '../../config/speed.constants';
import { useSpeedTest } from '../../hooks/useSpeedTest';
import { MetricPanel } from '../../components/MetricPanel';
import styles from './SpeedTestView.module.css';

export function SpeedTestView() {
  const {
    payloadMb,
    setPayloadMb,
    downloadMbps,
    uploadMbps,
    downloading,
    uploading,
    error,
    runDownload,
    runUpload,
  } = useSpeedTest();

  const busy = downloading || uploading;

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h1 className={styles.title}>Start a test</h1>
        <p className={styles.sub}>
          Choose a payload size, then run download or upload. Result colors
          reflect quality: green (strong), yellow (medium), red (weak).
        </p>
      </header>

      <div className={styles.card}>
        <div className={styles.field}>
          <label htmlFor="payload-mb" className={styles.label}>
            Payload size (MB)
          </label>
          <input
            id="payload-mb"
            type="number"
            min={UI_MIN_PAYLOAD_MB}
            max={UI_MAX_PAYLOAD_MB}
            step={1}
            value={payloadMb}
            onChange={(e) => setPayloadMb(Number(e.target.value))}
            className={styles.input}
          />
        </div>

        <div className={styles.row}>
          <MetricPanel
            label="Download"
            mbps={downloadMbps}
            actionLabel="Run download"
            busyLabel="Testing…"
            busy={downloading}
            disabled={busy}
            variant="primary"
            onAction={runDownload}
          />
          <MetricPanel
            label="Upload"
            mbps={uploadMbps}
            actionLabel="Run upload"
            busyLabel="Testing…"
            busy={uploading}
            disabled={busy}
            variant="secondary"
            onAction={runUpload}
          />
        </div>

        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}

        <div className={styles.legend}>
          <span className={styles.dot} data-quality="success" />
          Good ≥ 50 Mbps
          <span className={styles.dot} data-quality="warning" />
          15–50 Mbps
          <span className={styles.dot} data-quality="error" />
          &lt; 15 Mbps
        </div>

        <p className={styles.hint}>
          Results show throughput to your server — not your ISP&apos;s public
          internet speed.
        </p>
      </div>
    </div>
  );
}
