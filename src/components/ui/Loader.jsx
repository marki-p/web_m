import React from "react";

const Loader = ({ message = "Завантаження даних із сервера..." }) => {
  return (
    <div>
      <p><b>[Очікування відповіді сервера] {message}</b></p>
    </div>
  );
};

export default Loader;
