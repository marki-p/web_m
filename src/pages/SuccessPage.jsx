import React from "react";
import { useLocation, Link } from "react-router-dom";
import PrimaryButton from "../components/ui/PrimaryButton";

const SuccessPage = () => {
  const location = useLocation();
  const customer = location.state?.customer;
  const items = location.state?.items || [];
  const totalSum = location.state?.totalSum;
  const orderId = location.state?.orderId;

  return (
    <div>
      <h2>Замовлення успішно оформлено!</h2>
      <p>Дякуємо за покупку в нашому інтернет-магазині фототехніки.</p>
      {orderId && (
        <p>
          <b>Номер замовлення:</b> #{orderId}
        </p>
      )}
      {customer && (
        <fieldset>
          <legend>Деталі оформленого замовлення</legend>
          <p>
            <b>Отримувач:</b> {customer.firstName} {customer.lastName}
          </p>
          <p>
            <b>Email:</b> {customer.email}
          </p>
          <p>
            <b>Телефон:</b> {customer.phone}
          </p>
          <p>
            <b>Поштовий індекс:</b> {customer.zipCode}
          </p>
          <p>
            <b>Адреса доставки:</b> {customer.deliveryAddress}
          </p>
          {items.length > 0 && (
            <div>
              <p><b>Замовлені товари:</b></p>
              <ul>
                {items.map((item) => {
                  const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
                  return (
                    <li key={itemKey}>
                      {item.name} ({item.memory} МБ) — {item.quantity} шт. — {item.price * item.quantity} грн
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {totalSum !== undefined && (
            <p>
              <b>Сума до сплати:</b> {totalSum} грн
            </p>
          )}
        </fieldset>
      )}
      <p>
        Менеджер зв'яжеться з вами найближчим часом для підтвердження відправлення.
      </p>
      <p>
        <Link to="/catalog">
          <PrimaryButton>Повернутися до каталогу товарів</PrimaryButton>
        </Link>
        {" "}
        <Link to="/">
          <PrimaryButton>На головну сторінку</PrimaryButton>
        </Link>
      </p>
      <hr />
    </div>
  );
};

export default SuccessPage;
