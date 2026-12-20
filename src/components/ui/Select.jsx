import React from "react";

const Select = ({ id, name, value, options = [], onChange, onBlur, disabled = false }) => {
  return (
    <select id={id} name={name} value={value} onChange={onChange} onBlur={onBlur} disabled={disabled}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
