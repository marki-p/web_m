import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header>
      <h1>Магазин фотоапаратів</h1>
      <nav>
        <Link to="/">Головна</Link> |{" "}
        <Link to="/catalog">Каталог</Link> |{" "}
        <a href="#about">Про нас</a> |{" "}
        <a href="#contact">Контакти</a> |{" "}
        <Link to="/cart"><b>Кошик ({totalCount})</b></Link> |{" "}
        <Link to="/checkout">Оформлення замовлення</Link>
      </nav>
      <hr />
    </header>
  );
};

export default Header;
