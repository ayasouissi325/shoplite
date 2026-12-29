import Button from "./Button";
import styles from "./Feedback.module.css";

export default function ErrorMessage({
  titre = "Une erreur est survenue",
  message,
  onRetry,
}) {
  return (
    <div className={`${styles.box} ${styles.errorBox}`} role="alert">
      <span className={styles.icon} aria-hidden="true">
        ⚠️
      </span>
      <h2 className={styles.errorTitle}>{titre}</h2>
      {message && <p className={styles.message}>{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
