import { useId } from "react";
import styles from "./RatingStars.module.css";

export default function RatingStars({ note = 0, nbAvis, showValue = false }) {
  const gradPrefix = useId();
  const safeNote = Math.max(0, Math.min(5, Number(note) || 0));

  return (
    <div
      className={styles.wrapper}
      aria-label={`Note ${safeNote.toFixed(1).replace(".", ",")} sur 5${
        nbAvis !== undefined ? `, ${nbAvis} avis` : ""
      }`}
    >
      <span className={styles.stars} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => {
          const fill = safeNote >= index ? "full" : safeNote >= index - 0.5 ? "half" : "empty";
          const gradId = `${gradPrefix}-half-${index}`;
          return (
            <svg
              key={index}
              viewBox="0 0 24 24"
              className={styles.star}
              role="img"
              aria-hidden="true"
            >
              {fill === "half" && (
                <defs>
                  <linearGradient id={gradId}>
                    <stop offset="50%" stopColor="var(--color-alert)" />
                    <stop offset="50%" stopColor="var(--color-border)" />
                  </linearGradient>
                </defs>
              )}
              <path
                d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14 6.16 20.21l1.11-6.5-4.72-4.6 6.53-.95L12 2.25z"
                fill={
                  fill === "full"
                    ? "var(--color-alert)"
                    : fill === "half"
                      ? `url(#${gradId})`
                      : "var(--color-border)"
                }
              />
            </svg>
          );
        })}
      </span>
      {showValue && <span>{safeNote.toFixed(1).replace(".", ",")}</span>}
      {nbAvis !== undefined && <span className={styles.count}>({nbAvis})</span>}
    </div>
  );
}
