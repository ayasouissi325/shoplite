import { useEffect, useRef, useId } from "react";
import styles from "./Modal.module.css";

export default function Modal({ ouverte, titre, onFermer, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!ouverte) return;
    const previousFocus = document.activeElement;
    dialogRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        onFermer?.();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [ouverte, onFermer]);

  if (!ouverte) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onFermer?.();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titre ? titleId : undefined}
        tabIndex={-1}
        className={styles.dialog}
      >
        <div className={styles.header}>
          {titre && <h2 id={titleId}>{titre}</h2>}
          <button
            type="button"
            className={styles.close}
            onClick={onFermer}
            aria-label="Fermer la fenêtre"
          >
            ×
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
