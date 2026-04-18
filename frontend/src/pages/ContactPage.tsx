import { SignatureCard } from '../components/signature/SignatureCard';
import styles from './ContactPage.module.css';

export function ContactPage() {
  return (
    <div className={styles.page}>
      <SignatureCard />
    </div>
  );
}
