import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../redux/cartSlice";
import PrimaryButton from "../components/ui/PrimaryButton";

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalSum = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div>
        <h2>Кошик покупця</h2>
        <p>Ваш кошик наразі порожній.</p>
        <Link to="/catalog">
          <PrimaryButton>Перейти до каталогу товарів</PrimaryButton>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Кошик покупця</h2>
      <table border="1" cellPadding="6" cellSpacing="0">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Ціна за одиницю</th>
            <th>Кількість</th>
            <th>Сума</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
            return (
              <tr key={itemKey}>
                <td>
                  <b>{item.name}</b> ({item.category}, {item.memory} МБ)
                </td>
                <td>{item.price} грн</td>
                <td>
                  <PrimaryButton onClick={() => dispatch(decreaseQuantity(itemKey))}>-</PrimaryButton>
                  {" "}
                  <span><b>{item.quantity}</b></span>
                  {" "}
                  <PrimaryButton onClick={() => dispatch(increaseQuantity(itemKey))}>+</PrimaryButton>
                </td>
                <td>{item.price * item.quantity} грн</td>
                <td>
                  <PrimaryButton onClick={() => dispatch(removeFromCart(itemKey))}>
                    Видалити
                  </PrimaryButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3>Загальна сума до сплати: {totalSum} грн</h3>
      <p>
        <PrimaryButton onClick={() => dispatch(clearCart())}>
          Очистити кошик
        </PrimaryButton>
        {" "}
        <Link to="/catalog">
          <PrimaryButton>Продовжити покупки</PrimaryButton>
        </Link>
        {" "}
        <Link to="/checkout">
          <PrimaryButton><b>Перейти до оформлення замовлення</b></PrimaryButton>
        </Link>
      </p>
      <hr />
    </div>
  );
};

export default CartPage;
