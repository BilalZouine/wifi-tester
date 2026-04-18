import { useCallback, useState } from 'react';
import {
  getPlainTextSignature,
  PROJECT_SIGNATURE,
} from '../../config/signature';
import styles from './SignatureCard.module.css';

function IconMail() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M4 7l8 5.5L20 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3h3l1.5 4-2 1.5c1 2.5 3.5 5 6 6l1.5-2 4 1.5v3c0 .5-.5 1-1 1C10.5 21 3 13.5 3 4c0-.5.5-1 1-1z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconCopy() {
  return (
    <svg className={styles.iconSm} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 9V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4M9 9H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SignatureCard() {
  const [copied, setCopied] = useState(false);
  const s = PROJECT_SIGNATURE;

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(getPlainTextSignature());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <article className={styles.card}>
      <p className={styles.intro}>{s.intro}</p>

      <h1 className={styles.name}>{s.author}</h1>
      <p className={styles.role}>{s.role}</p>

      <ul className={styles.list}>
        <li>
          <IconMail />
          <a href={`mailto:${s.email}`} className={styles.lineLink}>
            {s.email}
          </a>
        </li>
        <li>
          <IconPhone />
          <a href={`tel:${s.phone.replace(/\s/g, '')}`} className={styles.lineLink}>
            {s.phone}
          </a>
        </li>
        <li>
          <IconLinkedIn />
          {s.linkedInUrl ? (
            <a
              href={s.linkedInUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={styles.lineLink}
            >
              {s.linkedInLabel}
            </a>
          ) : (
            <span className={styles.lineText}>{s.linkedInLabel}</span>
          )}
        </li>
      </ul>

      <button type="button" className={styles.copyBtn} onClick={copy}>
        <IconCopy />
        {copied ? 'Copied!' : 'Copy plain-text signature'}
      </button>
      <p className={styles.copyHint}>
        Copies name, email, phone, and LinkedIn line for use in emails or
        messages.
      </p>
    </article>
  );
}
