import { memo } from "react";

const Select = memo(function Select({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  error,
  ...rest
}) {
  return (
    <div className="form-group">
      {label && <label htmlFor={name}>{label}</label>}
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className={error ? "input-error" : ""}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => {
          const val = typeof opt === "string" ? opt : opt.value;
          const labelText = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={val} value={val}>
              {labelText}
            </option>
          );
        })}
      </select>
      {error && <span className="error">{error}</span>}
    </div>
  );
});

export default Select;