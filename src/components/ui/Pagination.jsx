import styles from "./Pagination.module.css";

export default function Pagination({ page = 1, totalPages = 1, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className={styles.nav} aria-label="Pagination">
      <button
        type="button"
        className={styles.btn}
        disabled={page <= 1}
        onClick={() => onChange?.(page - 1)}
        aria-label="Page précédente"
      >
        ‹
      </button>
      {pages.map((num) => (
        <button
          key={num}
          type="button"
          className={`${styles.btn} ${num === page ? styles.active : ""}`}
          aria-current={num === page ? "page" : undefined}
          onClick={() => onChange?.(num)}
        >
          {num}
        </button>
      ))}
      <button
        type="button"
        className={styles.btn}
        disabled={page >= totalPages}
        onClick={() => onChange?.(page + 1)}
        aria-label="Page suivante"
      >
        ›
      </button>
    </nav>
  );
}
