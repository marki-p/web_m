import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <h1>Магазин фотоапаратів</h1>
      <nav>
        <Link to="/">Головна</Link> |{" "}
        <Link to="/catalog">Каталог</Link> |{" "}
        <a href="#about">Про нас</a> |{" "}
        <a href="#contact">Контакти</a> |{" "}
        <span>Кошик (0)</span>
      </nav>
      <hr />
    </header>
  );
};

export default Header;
