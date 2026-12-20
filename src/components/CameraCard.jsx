import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import PrimaryButton from "./ui/PrimaryButton";
import Select from "./ui/Select";
import {
  getSelectedMemoryOption,
  toMemorySelectOptions
} from "../utils/cameraMemory";

const CameraCard = ({ camera }) => {
  const dispatch = useDispatch();
  const selectOptions = toMemorySelectOptions(camera);
  const [selectedMemory, setSelectedMemory] = useState(
    selectOptions[0]?.value ?? String(camera.memory)
  );

  const selectedOption = getSelectedMemoryOption(camera, selectedMemory);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...camera,
        memory: selectedOption.memory,
        price: selectedOption.price
      })
    );
  };

  return (
    <div>
      <h4>{camera.name}</h4>
      <p>Категорія: {camera.category}</p>
      <p>
        <label htmlFor={`memory-${camera.id}`}>Об'єм пам'яті: </label>
        <Select
          id={`memory-${camera.id}`}
          value={String(selectedOption.memory)}
          options={selectOptions}
          onChange={(e) => setSelectedMemory(e.target.value)}
        />
      </p>
      <p>Оптичний зум: {camera.zoom}x</p>
      <p>Ціна: {selectedOption.price} грн</p>
      <p>{camera.description}</p>
      <p>
        <Link to={`/catalog/${camera.id}`}>
          <PrimaryButton>Детальніше</PrimaryButton>
        </Link>
        {" "}
        <PrimaryButton onClick={handleAddToCart}>Додати до кошика</PrimaryButton>
      </p>
      <hr />
    </div>
  );
};

export default CameraCard;
