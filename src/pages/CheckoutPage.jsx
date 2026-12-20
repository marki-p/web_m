import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { clearCart } from "../redux/cartSlice";
import { submitOrder } from "../api/cameraService";
import PrimaryButton from "../components/ui/PrimaryButton";
import Input from "../components/ui/Input";
import ErrorMessage from "../components/ErrorMessage";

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
    .max(100, "Адреса доставки не може перевищувати 100 символів")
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
      deliveryAddress: ""
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      let orderId;
      try {
        const response = await submitOrder({
          customer: {
            ...values,
            zipCode: Number(values.zipCode)
          },
          items: cartItems,
          totalPrice: totalSum,
          createdAt: new Date().toISOString()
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
            orderId
          }
        });
      }
    }
  });

  if (cartItems.length === 0) {
    return (
      <div>
        <h2>Оформлення замовлення</h2>
        <p>Ваш кошик порожній. Щоб перейти до оформлення, спершу додайте фотоапарати з каталогу.</p>
        <Link to="/catalog">
          <PrimaryButton>Перейти до каталогу</PrimaryButton>
        </Link>
      </div>
    );
  }

  const allErrors = Object.values(formik.errors);

  return (
    <div>
      <h2>Оформлення замовлення та доставка товару</h2>
      <fieldset>
        <legend>Підсумок замовлення</legend>
        <p><b>Кількість товарів у замовленні:</b> {totalCount}</p>
        <ul>
          {cartItems.map((item) => {
            const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
            return (
              <li key={itemKey}>
                <b>{item.name}</b> ({item.memory} МБ) — {item.quantity} шт. × {item.price} грн = {item.price * item.quantity} грн
              </li>
            );
          })}
        </ul>
        <p><b>Загальна сума до сплати:</b> {totalSum} грн</p>
      </fieldset>
      <hr />
      <form onSubmit={formik.handleSubmit} noValidate>
        {formik.submitCount > 0 && allErrors.length > 0 && (
          <ErrorMessage errors={allErrors} />
        )}
        <fieldset>
          <legend>Дані покупця та доставка</legend>
          <p>
            <label htmlFor="firstName">Ім'я: </label>
            <br />
            <Input
              id="firstName"
              name="firstName"
              placeholder="Маркіян"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.firstName || formik.submitCount > 0) && formik.errors.firstName && (
              <ErrorMessage error={formik.errors.firstName} />
            )}
          </p>

          <p>
            <label htmlFor="lastName">Прізвище: </label>
            <br />
            <Input
              id="lastName"
              name="lastName"
              placeholder="Пирч"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.lastName || formik.submitCount > 0) && formik.errors.lastName && (
              <ErrorMessage error={formik.errors.lastName} />
            )}
          </p>

          <p>
            <label htmlFor="email">Електронна пошта: </label>
            <br />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="markiian@example.com"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.email || formik.submitCount > 0) && formik.errors.email && (
              <ErrorMessage error={formik.errors.email} />
            )}
          </p>

          <p>
            <label htmlFor="phone">Контактний телефон: </label>
            <br />
            <Input
              id="phone"
              name="phone"
              placeholder="+380XXXXXXXXX"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.phone || formik.submitCount > 0) && formik.errors.phone && (
              <ErrorMessage error={formik.errors.phone} />
            )}
          </p>

          <p>
            <label htmlFor="zipCode">Поштовий індекс: </label>
            <br />
            <Input
              id="zipCode"
              name="zipCode"
              placeholder="79000"
              value={formik.values.zipCode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.zipCode || formik.submitCount > 0) && formik.errors.zipCode && (
              <ErrorMessage error={formik.errors.zipCode} />
            )}
          </p>

          <p>
            <label htmlFor="deliveryAddress">Адреса доставки: </label>
            <br />
            <Input
              id="deliveryAddress"
              name="deliveryAddress"
              placeholder="вул. Університетська, буд. 1, кв. 10"
              value={formik.values.deliveryAddress}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {(formik.touched.deliveryAddress || formik.submitCount > 0) && formik.errors.deliveryAddress && (
              <ErrorMessage error={formik.errors.deliveryAddress} />
            )}
          </p>

          <p>
            <PrimaryButton type="submit" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? "Обробка замовлення..." : "Підтвердити та оформити замовлення"}
            </PrimaryButton>
            {" "}
            <Link to="/cart">
              <PrimaryButton>Повернутися до кошика</PrimaryButton>
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default CheckoutPage;
