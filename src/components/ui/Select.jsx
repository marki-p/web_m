import React from "react";

const Select = ({ value, onChange, options, name, id }) => {
  return (
    <select id={id} name={name} value={value} onChange={onChange}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
