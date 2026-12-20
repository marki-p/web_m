import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ArrowLeft, ShoppingBag, User, Receipt } from "lucide-react";
import { clearCart } from "../redux/cartSlice";
import { submitOrder } from "../api/cameraService";
import PrimaryButton from "../components/ui/PrimaryButton";
import Input from "../components/ui/Input";
import ErrorMessage from "../components/ErrorMessage";
import { getCameraImage } from "../utils/cameraImages";
import { formatPrice } from "../utils/format";

const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .required("Ім'я є обов'язковим для заповнення")
    .min(2, "Ім'я повинно містити щонайменше 2 символи")
    .max(30, "Ім'я не може бути довшим за 30 символів")
    .matches(
      /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'\s-]+$/,
      "Ім'я повинно містити виключно літери, дефіс або апостроф"
    ),
  lastName: Yup.string()
    .trim()
    .required("Прізвище є обов'язковим для заповнення")
    .min(2, "Прізвище повинно містити щонайменше 2 символи")
    .max(30, "Прізвище не може бути довшим за 30 символів")
    .matches(
      /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'\s-]+$/,
      "Прізвище повинно містити виключно літери, дефіс або апостроф"
    ),
  email: Yup.string()
    .trim()
    .required("Електронна пошта є обов'язковою для заповнення")
    .email("Введено некоректний формат email адреси (приклад: client@domain.com)")
    .max(100, "Електронна пошта не може перевищувати 100 символів"),
  phone: Yup.string()
    .trim()
    .required("Номер телефону є обов'язковим для заповнення")
    .matches(
      /^\+?380\d{9}$/,
      "Номер телефону повинен відповідати формату України: +380XXXXXXXXX або 380XXXXXXXXX"
    ),
  zipCode: Yup.number()
    .typeError("Поштовий індекс повинен складатися лише з цифр")
    .required("Поштовий індекс є обов'язковим для заповнення")
    .integer("Поштовий індекс має бути цілим числом")
    .min(10000, "Поштовий індекс в Україні містить не менше 5 цифр (від 10000)")
    .max(99999, "Поштовий індекс в Україні містить не більше 5 цифр (до 99999)"),
  deliveryAddress: Yup.string()
    .trim()
    .required("Адреса доставки є обов'язковою для заповнення")
    .min(5, "Адреса доставки повинна містити щонайменше 5 символів")
    .max(100, "Адреса доставки не може перевищувати 100 символів"),
});

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalSum = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      zipCode: "",
      deliveryAddress: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      let orderId;
      try {
        const response = await submitOrder({
          customer: {
            ...values,
            zipCode: Number(values.zipCode),
          },
          items: cartItems,
          totalPrice: totalSum,
          createdAt: new Date().toISOString(),
        });
        orderId = response?.orderId;
      } catch {
      } finally {
        setSubmitting(false);
        dispatch(clearCart());
        navigate("/success", {
          state: {
            customer: values,
            items: cartItems,
            totalSum,
            orderId,
          },
        });
      }
    },
  });

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-[#242424] bg-[#171717] p-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#0F0F0F]">
            <ShoppingBag className="h-5 w-5 text-[#6E6E6E]" strokeWidth={1.75} />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#FAFAFA]">
              Оформлення замовлення
            </h2>
            <p className="text-sm text-[#A0A0A0]">
              Ваш кошик порожній. Щоб перейти до оформлення, спершу додайте фотоапарати з каталогу.
            </p>
          </div>
          <Link to="/catalog" className="inline-block pt-1">
            <PrimaryButton variant="primary">До каталогу</PrimaryButton>
          </Link>
        </div>
      </div>
    );
  }

  const allErrors = Object.values(formik.errors);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm sm:text-base font-medium text-[#A0A0A0] transition-colors hover:bg-[#171717] hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Повернутися</span>
        </Link>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Оформлення замовлення
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="relative overflow-hidden lg:col-span-7 rounded-2xl border border-[#242424] bg-[#171717] p-6 space-y-5"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/35 to-transparent" />
          <div className="flex items-center gap-2.5 border-b border-[#242424] pb-3.5">
            <User className="h-4 w-4 text-[#3ECF8E]" strokeWidth={1.75} />
            <h3 className="text-sm font-semibold text-[#FAFAFA]">
              Дані доставки
            </h3>
          </div>

          {formik.submitCount > 0 && allErrors.length > 0 && (
            <ErrorMessage errors={allErrors} />
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="firstName"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Ім&apos;я
              </label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Маркіян"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.firstName || formik.submitCount > 0) &&
                  Boolean(formik.errors.firstName)
                }
              />
              {(formik.touched.firstName || formik.submitCount > 0) &&
                formik.errors.firstName && (
                  <ErrorMessage error={formik.errors.firstName} />
                )}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Прізвище
              </label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Пирч"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.lastName || formik.submitCount > 0) &&
                  Boolean(formik.errors.lastName)
                }
              />
              {(formik.touched.lastName || formik.submitCount > 0) &&
                formik.errors.lastName && (
                  <ErrorMessage error={formik.errors.lastName} />
                )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
                placeholder="markiian@example.com"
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
                htmlFor="phone"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Телефон
              </label>
              <Input
                id="phone"
                name="phone"
                placeholder="+380XXXXXXXXX"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.phone || formik.submitCount > 0) &&
                  Boolean(formik.errors.phone)
                }
              />
              {(formik.touched.phone || formik.submitCount > 0) &&
                formik.errors.phone && (
                  <ErrorMessage error={formik.errors.phone} />
                )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label
                htmlFor="zipCode"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Поштовий індекс
              </label>
              <Input
                id="zipCode"
                name="zipCode"
                placeholder="79000"
                value={formik.values.zipCode}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.zipCode || formik.submitCount > 0) &&
                  Boolean(formik.errors.zipCode)
                }
              />
              {(formik.touched.zipCode || formik.submitCount > 0) &&
                formik.errors.zipCode && (
                  <ErrorMessage error={formik.errors.zipCode} />
                )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="deliveryAddress"
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Адреса доставки
              </label>
              <Input
                id="deliveryAddress"
                name="deliveryAddress"
                placeholder="вул. Університетська, буд. 1, кв. 10"
                value={formik.values.deliveryAddress}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                hasError={
                  (formik.touched.deliveryAddress || formik.submitCount > 0) &&
                  Boolean(formik.errors.deliveryAddress)
                }
              />
              {(formik.touched.deliveryAddress || formik.submitCount > 0) &&
                formik.errors.deliveryAddress && (
                  <ErrorMessage error={formik.errors.deliveryAddress} />
                )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#242424] pt-4">
            <PrimaryButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={formik.isSubmitting}
              className="flex-1 sm:flex-none"
            >
              {formik.isSubmitting
                ? "Обробка..."
                : "Підтвердити замовлення"}
            </PrimaryButton>
            <Link to="/cart">
              <PrimaryButton variant="secondary" size="lg">
                Кошик
              </PrimaryButton>
            </Link>
          </div>
        </form>

        <aside className="relative overflow-hidden lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#242424] bg-[#171717] p-6 space-y-4">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/35 to-transparent" />
          <div className="flex items-center justify-between border-b border-[#242424] pb-3.5">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-[#3ECF8E]" strokeWidth={1.75} />
              <h3 className="text-sm font-semibold text-[#FAFAFA]">
                Замовлення
              </h3>
            </div>
            <span className="text-xs tabular-nums text-[#6E6E6E]">
              {totalCount} шт.
            </span>
          </div>

          <ul className="divide-y divide-[#242424]">
            {cartItems.map((item) => {
              const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
              return (
                <li key={itemKey} className="flex items-center gap-3 py-3">
                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded-md border border-[#242424] bg-[#0F0F0F]">
                    <img
                      src={getCameraImage(item)}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-[#FAFAFA]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#6E6E6E]">
                      {item.memory} МБ · {item.quantity} шт. × {formatPrice(item.price)}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-[#FAFAFA]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="flex items-baseline justify-between border-t border-[#242424] pt-4">
            <span className="text-xs text-[#A0A0A0]">Разом</span>
            <span className="text-xl font-semibold tabular-nums tracking-tight text-[#3ECF8E]">
              {formatPrice(totalSum)}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
