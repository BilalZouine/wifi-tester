import { APP_NAME } from '../config/app';
import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>About {APP_NAME}</h1>
      <p className={styles.p}>
        {APP_NAME} measures <strong>throughput between your device and a server you
        control</strong> — for example on your home or office network. It is not a
        public internet speed test: your ISP&apos;s headline speed is a different
        measurement.
      </p>
      <h2 className={styles.h2}>Download</h2>
      <p className={styles.p}>
        The app downloads a fixed amount of data and measures how long it takes
        to arrive. The result is shown as megabits per second (Mbps), based on
        bytes received and elapsed time.
      </p>
      <h2 className={styles.h2}>Upload</h2>
      <p className={styles.p}>
        The app sends a block of data to the server and measures how long the
        full transfer takes, including the server&apos;s response. That
        throughput is also shown in Mbps.
      </p>
      <h2 className={styles.h2}>On your network</h2>
      <p className={styles.p}>
        For the most useful Wi‑Fi or LAN checks, run the app on one computer and
        open it from another phone or PC using the same network — so you
        measure real wireless or wired paths to your server.
      </p>
    </article>
  );
}
