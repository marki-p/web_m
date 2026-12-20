import React from "react";

const Input = ({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false
}) => {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      disabled={disabled}
    />
  );
};

export default Input;
