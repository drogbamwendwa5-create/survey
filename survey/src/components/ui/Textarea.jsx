import { memo } from "react";

const Textarea = memo(function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  rows = 4,
  error,
  ...rest
}) {
  return (
    <div className="form-group">
      {label && <label htmlFor={name}>{label}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={error ? "input-error" : ""}
        {...rest}
      />
      {error && <span className="error">{error}</span>}
    </div>
  );
});

export default Textarea;