import { formatPrix } from "../../utils/formatPrix";
import styles from "./Price.module.css";

export default function Price({
  centimes,
  barre = false,
  size = "md",
  className = "",
}) {
  return (
    <span
      className={`${styles.price} ${barre ? styles.barre : ""} ${styles[size] ?? styles.md} ${className}`}
    >
      {formatPrix(centimes)}
    </span>
  );
}
