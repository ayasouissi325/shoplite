import styles from "./Stepper.module.css";

export default function Stepper({ etapes = [], etapeCourante = 0 }) {
  return (
    <ol className={styles.stepper} aria-label="Étapes de commande">
      {etapes.map((label, index) => {
        const isDone = index < etapeCourante;
        const isCurrent = index === etapeCourante;
        return (
          <li
            key={label}
            className={`${styles.step} ${isDone ? styles.done : ""} ${
              isCurrent ? styles.current : ""
            }`}
            aria-current={isCurrent ? "step" : undefined}
          >
            <span className={styles.circle}>{isDone ? "✓" : index + 1}</span>
            <span className={styles.label}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
