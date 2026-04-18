import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Local network throughput</p>
        <h1 className={styles.title}>
          Measure download and upload to your own server
        </h1>
        <p className={styles.lead}>
          Run a quick test against your NestJS API — useful for Wi‑Fi tuning, LAN
          checks, and comparing devices on the same network.
        </p>
        <div className={styles.actions}>
          <Link to="/start" className={styles.primary}>
            Start speed test
          </Link>
          <Link to="/about" className={styles.secondary}>
            How it works
          </Link>
          <Link to="/contact" className={styles.tertiary}>
            Contact & signature
          </Link>
        </div>
      </section>

      <ul className={styles.points}>
        <li>
          <strong>Download</strong> pulls a sample of data and measures how fast
          it arrives.
        </li>
        <li>
          <strong>Upload</strong> sends data to the server and measures the
          transfer time.
        </li>
        <li>
          <strong>Tip:</strong> use your machine&apos;s LAN address so phones
          and other PCs on the same network can reach the app.
        </li>
      </ul>
    </div>
  );
}
