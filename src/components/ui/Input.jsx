import { useId } from "react";
import styles from "./Field.module.css";

export default function Input({
  label,
  name,
  value,
  onChange,
  error,
  hint,
  type = "text",
  placeholder,
  required = false,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const id = rest.id ?? (name ? `input-${name}-${autoId}` : autoId);
  const errorId = `${id}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.control} ${error ? styles.controlError : ""}`}
        {...rest}
      />
      {hint && !error && <span className={styles.hint}>{hint}</span>}
      {error && (
        <span id={errorId} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}
