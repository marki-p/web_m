import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import PrimaryButton from "../components/ui/PrimaryButton";
import Loader from "../components/ui/Loader";
import { fetchCameraById } from "../api/cameraService";

const ItemPage = () => {
  const { id } = useParams();
  const [camera, setCamera] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadCamera = async () => {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const data = await fetchCameraById(id);
        setCamera(data);
      } catch {
        setErrorMessage(`Не вдалося завантажити дані для фотоапарата з ID: ${id}`);
      } finally {
        setIsLoading(false);
      }
    };

    loadCamera();
  }, [id]);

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

  return (
    <div>
      <h2>{camera.name}</h2>
      <p><b>Категорія:</b> {camera.category}</p>
      <p><b>Тип сенсора:</b> {camera.sensor}</p>
      <p><b>Об'єм пам'яті:</b> {camera.memory} МБ</p>
      <p><b>Оптичний зум:</b> {camera.zoom}x</p>
      <p><b>Ціна:</b> {camera.price} грн</p>
      <p><b>Детальний опис товару:</b></p>
      <p>{camera.description}</p>
      <hr />
      <Link to="/catalog">
        <PrimaryButton>Повернутися до каталогу</PrimaryButton>
      </Link>
    </div>
  );
};

export default ItemPage;
