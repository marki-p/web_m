import React from "react";
import { Link } from "react-router-dom";
import PrimaryButton from "./ui/PrimaryButton";

const CameraCard = ({ camera }) => {
  return (
    <div>
      <h4>{camera.name}</h4>
      <p>Категорія: {camera.category}</p>
      <p>Об'єм пам'яті: {camera.memory} МБ</p>
      <p>Оптичний зум: {camera.zoom}x</p>
      <p>Ціна: {camera.price} грн</p>
      <p>{camera.description}</p>
      <Link to={`/catalog/${camera.id}`}>
        <PrimaryButton>Детальніше</PrimaryButton>
      </Link>
      <hr />
    </div>
  );
};

export default CameraCard;
