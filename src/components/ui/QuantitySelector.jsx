import styles from "./QuantitySelector.module.css";

export default function QuantitySelector({
  value = 1,
  min = 1,
  max = 99,
  onChange,
  onDecrementAtMin,
  disabled = false,
  ariaLabel = "Quantité",
}) {
  const canDecrement = !disabled && (value > min || Boolean(onDecrementAtMin));
  const canIncrement = !disabled && value < max;

  function handleDec() {
    if (value > min) {
      onChange?.(value - 1);
    } else if (onDecrementAtMin) {
      onDecrementAtMin();
    }
  }

  function handleInc() {
    if (value < max) {
      onChange?.(value + 1);
    }
  }

  return (
    <div className={styles.wrapper} role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={styles.btn}
        onClick={handleDec}
        disabled={!canDecrement}
        aria-label="Diminuer la quantité"
      >
        −
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.btn}
        onClick={handleInc}
        disabled={!canIncrement}
        aria-label="Augmenter la quantité"
      >
        +
      </button>
    </div>
  );
}
