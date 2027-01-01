import styles from "./Logo.module.css";

export default function Logo({ compact = false }) {
  return (
    <span className={styles.logo}>
      <span className={styles.mark} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>
      {!compact && <span className={styles.name}>SportSee</span>}
    </span>
  );
}
