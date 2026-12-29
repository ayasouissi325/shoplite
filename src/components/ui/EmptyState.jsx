import styles from "./Feedback.module.css";

export default function EmptyState({ icon = "📦", titre, message, action }) {
  return (
    <div className={styles.box}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {titre && <h2>{titre}</h2>}
      {message && <p className={styles.message}>{message}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
