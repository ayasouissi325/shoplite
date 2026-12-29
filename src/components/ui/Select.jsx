import { useId } from "react";
import styles from "./Field.module.css";

export default function Select({
  label,
  name,
  options = [],
  value,
  onChange,
  error,
  placeholder,
  required = false,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const id = rest.id ?? (name ? `select-${name}-${autoId}` : autoId);
  const errorId = `${id}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.control} ${error ? styles.controlError : ""}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}
