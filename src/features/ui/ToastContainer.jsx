import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supprimerToast } from "./uiSlice";
import styles from "./ToastContainer.module.css";

function ToastItem({ toast }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(supprimerToast(toast.id));
    }, toast.duree ?? 3000);
    return () => clearTimeout(timer);
  }, [dispatch, toast.id, toast.duree]);

  return (
    <div
      role={toast.type === "erreur" ? "alert" : "status"}
      className={`${styles.toast} ${styles[toast.type] ?? styles.info}`}
    >
      <span className={styles.message}>{toast.message}</span>
      <button
        type="button"
        className={styles.close}
        onClick={() => dispatch(supprimerToast(toast.id))}
        aria-label="Fermer la notification"
      >
        ×
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useSelector((state) => state.ui.toasts);
  if (toasts.length === 0) return null;

  return (
    <div className={styles.container} aria-live="polite" aria-relevant="additions">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
