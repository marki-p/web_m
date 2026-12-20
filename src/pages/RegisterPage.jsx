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
    .oneOf([Yup.ref("password")], "Паролі не збігаються"),
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const response = await registerUser({
          name: values.name,
          email: values.email,
          password: values.password,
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
    },
  });

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md items-center px-4 py-12">
      <div className="relative w-full">
        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#3ECF8E]/[0.06] blur-2xl" />
        <div className="relative overflow-hidden rounded-2xl border border-[#242424] bg-[#171717] p-6 sm:p-8 space-y-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/40 to-transparent" />

          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
              Реєстрація
            </h2>
            <p className="text-xs leading-relaxed text-[#A0A0A0]">
              Створіть обліковий запис для доступу до магазину.
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Ім&apos;я
              </label>
              <Input
                id="name"
                name="name"
                placeholder="Маркіян"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.name || formik.submitCount > 0) &&
                  Boolean(formik.errors.name)
                }
              />
              {(formik.touched.name || formik.submitCount > 0) &&
                formik.errors.name && <ErrorMessage error={formik.errors.name} />}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="client@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.email || formik.submitCount > 0) &&
                  Boolean(formik.errors.email)
                }
              />
              {(formik.touched.email || formik.submitCount > 0) &&
                formik.errors.email && (
                  <ErrorMessage error={formik.errors.email} />
                )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Пароль
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Мінімум 6 символів"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.password || formik.submitCount > 0) &&
                  Boolean(formik.errors.password)
                }
              />
              {(formik.touched.password || formik.submitCount > 0) &&
                formik.errors.password && (
                  <ErrorMessage error={formik.errors.password} />
                )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Підтвердіть пароль
              </label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Повторіть пароль"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.confirmPassword || formik.submitCount > 0) &&
                  Boolean(formik.errors.confirmPassword)
                }
              />
              {(formik.touched.confirmPassword || formik.submitCount > 0) &&
                formik.errors.confirmPassword && (
                  <ErrorMessage error={formik.errors.confirmPassword} />
                )}
            </div>

            {serverError && <ErrorMessage error={serverError} />}

            <PrimaryButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={formik.isSubmitting}
              className="w-full"
            >
              {formik.isSubmitting ? "Реєстрація..." : "Зареєструватися"}
            </PrimaryButton>
          </form>

          <p className="border-t border-[#242424] pt-4 text-center text-xs text-[#A0A0A0]">
            Вже маєте обліковий запис?{" "}
            <Link to="/login" className="font-medium text-[#3ECF8E] hover:underline">
              Увійти
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
