import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../api/authService";
import { saveAuthUser } from "../utils/auth";
import Input from "../components/ui/Input";
import PrimaryButton from "../components/ui/PrimaryButton";
import ErrorMessage from "../components/ErrorMessage";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .required("Електронна пошта є обов'язковою для заповнення")
    .email("Введено некоректний формат електронної пошти"),
  password: Yup.string()
    .required("Пароль є обов'язковим для заповнення")
    .min(6, "Пароль повинен містити щонайменше 6 символів")
});

const LoginPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const response = await loginUser({
          email: values.email,
          password: values.password
        });
        saveAuthUser(response.user.email, response.token);
        navigate("/", { replace: true });
      } catch (error) {
        setServerError(
          error.response?.data?.error || "Не вдалося виконати вхід. Спробуйте ще раз."
        );
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <div>
      <h2>Вхід до акаунту</h2>
      <p>Увійдіть, щоб отримати доступ до каталогу фотоапаратів та кошика.</p>
      <form onSubmit={formik.handleSubmit} noValidate>
        <fieldset>
          <legend>Дані для входу</legend>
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

          {serverError && <ErrorMessage error={serverError} />}

          <p>
            <PrimaryButton type="submit" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? "Виконується вхід..." : "Увійти"}
            </PrimaryButton>
          </p>
        </fieldset>
      </form>
      <p>
        Не маєте облікового запису? <Link to="/register">Зареєструватися</Link>
      </p>
      <hr />
    </div>
  );
};

export default LoginPage;
