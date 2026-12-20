import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "./ui/PrimaryButton";
import { clearAuthUser, getAuthUserEmail } from "../utils/auth";
import { logoutUser } from "../api/authService";
import { resetCartState } from "../redux/cartSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const userEmail = getAuthUserEmail();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // ignore network error on logout
    }
    clearAuthUser();
    dispatch(resetCartState());
    navigate("/login", { replace: true });
  };

  return (
    <header>
      <h1>Магазин фотоапаратів</h1>
      {userEmail ? (
        <nav>
          <Link to="/">Головна</Link> |{" "}
          <Link to="/catalog">Каталог</Link> |{" "}
          <a href="#about">Про нас</a> |{" "}
          <a href="#contact">Контакти</a> |{" "}
          <Link to="/cart"><b>Кошик ({totalCount})</b></Link> |{" "}
          <Link to="/checkout">Оформлення замовлення</Link> |{" "}
          <span>Користувач: <b>{userEmail}</b></span>{" "}
          <PrimaryButton onClick={handleLogout}>Вийти</PrimaryButton>
        </nav>
      ) : (
        <nav>
          <Link to="/login">Вхід</Link> |{" "}
          <Link to="/register">Реєстрація</Link>
        </nav>
      )}
      <hr />
    </header>
  );
};

export default Header;
