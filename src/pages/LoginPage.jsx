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
    .min(6, "Пароль повинен містити щонайменше 6 символів"),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const response = await loginUser({
          email: values.email,
          password: values.password,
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
              Вхід
            </h2>
            <p className="text-xs leading-relaxed text-[#A0A0A0]">
              Увійдіть для доступу до каталогу та кошика.
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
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

            {serverError && <ErrorMessage error={serverError} />}

            <PrimaryButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={formik.isSubmitting}
              className="w-full"
            >
              {formik.isSubmitting ? "Вхід..." : "Увійти"}
            </PrimaryButton>
          </form>

          <p className="border-t border-[#242424] pt-4 text-center text-xs text-[#A0A0A0]">
            Не маєте облікового запису?{" "}
            <Link to="/register" className="font-medium text-[#3ECF8E] hover:underline">
              Зареєструватися
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
