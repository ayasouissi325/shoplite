import styles from "./Feedback.module.css";

export default function Skeleton({ lignes = 1, forme = "text", hauteur, largeur }) {
  if (forme === "card") {
    return (
      <div className={styles.skeletonCard} aria-hidden="true">
        <div className={`${styles.skeleton} ${styles.skeletonImage}`} />
        <div className={`${styles.skeleton} ${styles.skeletonRow}`} />
        <div className={`${styles.skeleton} ${styles.skeletonShort}`} />
        <div className={styles.skeletonBottom}>
          <div className={`${styles.skeleton}`} style={{ height: 20, width: "42%" }} />
          <div className={`${styles.skeleton}`} style={{ height: 34, width: "38%" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }} aria-hidden="true">
      {Array.from({ length: lignes }).map((_, idx) => (
        <div
          key={idx}
          className={`${styles.skeleton} ${forme === "circle" ? styles.skeletonCircle : ""}`}
          style={{
            height: hauteur ?? (forme === "circle" ? 40 : 14),
            width: largeur ?? (idx === lignes - 1 && lignes > 1 ? "65%" : "100%"),
          }}
        />
      ))}
    </div>
  );
}
