import styles from "./Feedback.module.css";

export default function Spinner({ taille = "md", centered = false, label = "Chargement..." }) {
  const el = (
    <span
      className={`${styles.spinner} ${styles[taille] ?? styles.md}`}
      role="status"
      aria-label={label}
    />
  );

  if (centered) {
    return <div className={styles.spinnerWrap}>{el}</div>;
  }
  return el;
}
