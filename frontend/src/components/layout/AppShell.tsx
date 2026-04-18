import { NavLink, Outlet } from 'react-router-dom';
import { APP_LOGO_URL } from '../../config/app';
import { PROJECT_SIGNATURE } from '../../config/signature';
import styles from './AppShell.module.css';

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/start', label: 'Start' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const footerLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/start', label: 'Start' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function AppShell() {
  const s = PROJECT_SIGNATURE;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.brand} end>
            {APP_LOGO_URL ? (
              <img
                src={APP_LOGO_URL}
                alt=""
                width={28}
                height={28}
                className={styles.brandLogo}
                decoding="async"
              />
            ) : (
              <span className={styles.brandMark} aria-hidden />
            )}
            <span className={styles.brandText}>{s.productName}</span>
          </NavLink>
          <nav className={styles.nav} aria-label="Main">
            {nav.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.linkActive}` : styles.link
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <div className={styles.bg} aria-hidden />

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerAccent} aria-hidden />
        <div className={styles.footerInner}>
          <div className={styles.footerGrid}>
            <div className={styles.footerCol}>
              <div className={styles.footerLogo}>{s.productName}</div>
              <p className={styles.footerTagline}>{s.tagline}</p>
            </div>

            <div className={styles.footerCol}>
              <h2 className={styles.footerHeading}>Shortcuts</h2>
              <ul className={styles.footerList}>
                {footerLinks.map(({ to, label, end }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        isActive
                          ? `${styles.footerLink} ${styles.footerLinkActive}`
                          : styles.footerLink
                      }
                    >
                      <span className={styles.footerBullet} aria-hidden />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h2 className={styles.footerHeading}>Contact</h2>
              <ul className={styles.footerContact}>
                <li>
                  <a href={`mailto:${s.email}`} className={styles.footerPlainLink}>
                    {s.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${s.phone.replace(/\s/g, '')}`} className={styles.footerPlainLink}>
                    {s.phone}
                  </a>
                </li>
                <li>
                  {s.linkedInUrl ? (
                    <a
                      href={s.linkedInUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={styles.footerPlainLink}
                    >
                      {s.linkedInLabel}
                    </a>
                  ) : (
                    <span className={styles.footerMuted}>{s.linkedInLabel}</span>
                  )}
                </li>
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h2 className={styles.footerHeading}>Location</h2>
              <p className={styles.footerLocation}>{s.location}</p>
            </div>
          </div>

          <p className={styles.footerDisclaimer}>
            Local throughput demo — not affiliated with public speedtest services.
          </p>
          <p className={styles.copyright}>
            © {s.year} {s.productName}. All rights reserved. · {s.author}
          </p>
        </div>
      </footer>
    </div>
  );
}
