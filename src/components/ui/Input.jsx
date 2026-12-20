import React from "react";

const Input = ({ type = "text", value, onChange, placeholder, id, name }) => {
  return (
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
};

export default Input;
