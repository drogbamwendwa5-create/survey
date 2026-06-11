import { memo } from "react";

const CheckboxGroup = memo(function CheckboxGroup({
  label,
  name,
  options = [],
  selected = [],
  onChange,
}) {
  const handleToggle = (option) => {
    const updated = selected.includes(option)
      ? selected.filter((item) => item !== option)
      : [...selected, option];
    onChange(name, updated);
  };

  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <div className="checkbox-group">
        {options.map((option) => (
          <label key={option} className="checkbox-item">
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => handleToggle(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
});

export default CheckboxGroup;