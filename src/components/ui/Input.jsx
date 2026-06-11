import { memo } from "react";

const Input = memo(function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  error,
  className = "",
  ...rest
}) {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className={`input-field${error ? " input-field-error" : ""}`}
        {...rest}
      />
      {error && <span className="input-field-msg">{error}</span>}
    </div>
  );
});

export default Input;