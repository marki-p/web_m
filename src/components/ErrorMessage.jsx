import React from "react";

const ErrorMessage = ({ error, errors }) => {
  const errorList = Array.isArray(errors) ? errors.filter(Boolean) : [];

  if (!error && errorList.length === 0) {
    return null;
  }

  return (
    <div>
      {error && (
        <div>
          <small>
            <b>Помилка: {error}</b>
          </small>
        </div>
      )}
      {errorList.length > 0 && (
        <fieldset>
          <legend>Помилки заповнення форми</legend>
          <ul>
            {errorList.map((msg, index) => (
              <li key={index}>
                <b>{msg}</b>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
    </div>
  );
};

export default ErrorMessage;
