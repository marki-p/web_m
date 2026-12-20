import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import PrimaryButton from "../components/ui/PrimaryButton";
import Select from "../components/ui/Select";
import Loader from "../components/ui/Loader";
import { fetchCameraById } from "../api/cameraService";
import {
  getSelectedMemoryOption,
  toMemorySelectOptions
} from "../utils/cameraMemory";

const ItemPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [camera, setCamera] = useState(null);
  const [selectedMemory, setSelectedMemory] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    const loadCamera = async () => {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const data = await fetchCameraById(id);
        setCamera(data);
        const options = toMemorySelectOptions(data);
        setSelectedMemory(options[0]?.value ?? String(data.memory));
      } catch {
        setErrorMessage(`Не вдалося завантажити дані для фотоапарата з ID: ${id}`);
      } finally {
        setIsLoading(false);
      }
    };

    loadCamera();
  }, [id]);

  const selectedOption = getSelectedMemoryOption(camera, selectedMemory);

  const handleAddToCart = () => {
    if (camera) {
      dispatch(
        addToCart({
          ...camera,
          memory: selectedOption.memory,
          price: selectedOption.price
        })
      );
      setAddedMessage(true);
      setTimeout(() => setAddedMessage(false), 2000);
    }
  };

  if (isLoading) {
    return <Loader message={`Завантаження деталей фотоапарата #${id}...`} />;
  }

  if (errorMessage || !camera) {
    return (
      <div>
        <h2>Помилка</h2>
        <p>{errorMessage || "Фотоапарат не знайдено."}</p>
        <Link to="/catalog">
          <PrimaryButton>Повернутися до каталогу</PrimaryButton>
        </Link>
      </div>
    );
  }

  const selectOptions = toMemorySelectOptions(camera);

  return (
    <div>
      <h2>{camera.name}</h2>
      <p><b>Категорія:</b> {camera.category}</p>
      <p><b>Тип сенсора:</b> {camera.sensor}</p>
      <p>
        <label htmlFor={`item-memory-${camera.id}`}><b>Об'єм пам'яті:</b> </label>
        <Select
          id={`item-memory-${camera.id}`}
          value={String(selectedOption.memory)}
          options={selectOptions}
          onChange={(e) => setSelectedMemory(e.target.value)}
        />
      </p>
      <p><b>Оптичний зум:</b> {camera.zoom}x</p>
      <p><b>Ціна:</b> {selectedOption.price} грн</p>
      <p><b>Детальний опис товару:</b></p>
      <p>{camera.description}</p>
      <p>
        <PrimaryButton onClick={handleAddToCart}>Додати до кошика</PrimaryButton>
        {" "}
        <Link to="/catalog">
          <PrimaryButton>Повернутися до каталогу</PrimaryButton>
        </Link>
      </p>
      {addedMessage && <p><b>Товар успішно додано до кошика!</b></p>}
      <hr />
    </div>
  );
};

export default ItemPage;
