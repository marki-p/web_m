import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { registerUser } from "../api/authService";
import { saveAuthUser } from "../utils/auth";
import Input from "../components/ui/Input";
import PrimaryButton from "../components/ui/PrimaryButton";
import ErrorMessage from "../components/ErrorMessage";

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .required("Ім'я користувача є обов'язковим для заповнення")
    .min(2, "Ім'я повинно містити щонайменше 2 символи")
    .max(30, "Ім'я не може перевищувати 30 символів"),
  email: Yup.string()
    .trim()
    .required("Електронна пошта є обов'язковою для заповнення")
    .email("Введено некоректний формат електронної пошти"),
  password: Yup.string()
    .required("Пароль є обов'язковим для заповнення")
    .min(6, "Пароль повинен містити щонайменше 6 символів"),
  confirmPassword: Yup.string()
    .required("Підтвердження пароля є обов'язковим")
    .oneOf([Yup.ref("password")], "Паролі не збігаються")
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const response = await registerUser({
          name: values.name,
          email: values.email,
          password: values.password
        });
        saveAuthUser(response.user.email, response.token);
        navigate("/", { replace: true });
      } catch (error) {
        setServerError(
          error.response?.data?.error || "Не вдалося зареєструватися. Спробуйте ще раз."
        );
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <div>
      <h2>Реєстрація</h2>
      <p>Створіть обліковий запис для доступу до магазину фотоапаратів.</p>
      <form onSubmit={formik.handleSubmit} noValidate>
        <fieldset>
          <legend>Дані нового користувача</legend>
          <p>
            <label htmlFor="name">Ім'я користувача: </label>
            <br />
            <Input
              id="name"
              name="name"
              placeholder="Маркіян"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.name || formik.submitCount > 0) && formik.errors.name && (
              <ErrorMessage error={formik.errors.name} />
            )}
          </p>

          <p>
            <label htmlFor="email">Електронна пошта: </label>
            <br />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="client@example.com"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.email || formik.submitCount > 0) && formik.errors.email && (
              <ErrorMessage error={formik.errors.email} />
            )}
          </p>

          <p>
            <label htmlFor="password">Пароль: </label>
            <br />
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Мінімум 6 символів"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.password || formik.submitCount > 0) && formik.errors.password && (
              <ErrorMessage error={formik.errors.password} />
            )}
          </p>

          <p>
            <label htmlFor="confirmPassword">Підтвердіть пароль: </label>
            <br />
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Повторіть пароль"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.confirmPassword || formik.submitCount > 0) && formik.errors.confirmPassword && (
              <ErrorMessage error={formik.errors.confirmPassword} />
            )}
          </p>

          {serverError && <ErrorMessage error={serverError} />}

          <p>
            <PrimaryButton type="submit" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? "Реєстрація..." : "Зареєструватися"}
            </PrimaryButton>
          </p>
        </fieldset>
      </form>
      <p>
        Вже маєте обліковий запис? <Link to="/login">Увійти</Link>
      </p>
      <hr />
    </div>
  );
};

export default RegisterPage;
