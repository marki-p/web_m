import React, { useState, useEffect } from "react";
import CameraCard from "../components/CameraCard";
import PrimaryButton from "../components/ui/PrimaryButton";
import Select from "../components/ui/Select";
import Input from "../components/ui/Input";
import Loader from "../components/ui/Loader";
import { fetchCameras } from "../api/cameraService";

const categoryOptions = [
  { value: "all", label: "Всі категорії" },
  { value: "Бездзеркальний", label: "Бездзеркальний" },
  { value: "Дзеркальний", label: "Дзеркальний" },
  { value: "Компактний", label: "Компактний" }
];

const zoomOptions = [
  { value: "all", label: "Будь-який зум" },
  { value: "8", label: "Від 8x" },
  { value: "10", label: "Від 10x" },
  { value: "14", label: "Від 14x" },
  { value: "18", label: "Від 18x" }
];

const CatalogPage = () => {
  const [cameras, setCameras] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedZoom, setSelectedZoom] = useState("all");

  const loadCameras = async (search = searchQuery, category = selectedCategory, zoom = selectedZoom) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== "all") params.category = category;
      if (zoom !== "all") params.zoom = zoom;

      const data = await fetchCameras(params);
      setCameras(data);
    } catch {
      setErrorMessage("Помилка зв'язку з сервером API. Переконайтеся, що бекенд запущено.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCameras();
  }, [selectedCategory, selectedZoom]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadCameras();
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedZoom("all");
    loadCameras("", "all", "all");
  };

  return (
    <div>
      <h2>Каталог фотоапаратів</h2>
      <fieldset>
        <legend>Параметри запиту до сервера (GET /api/cameras)</legend>
        <form onSubmit={handleSearchSubmit}>
          <p>
            <label htmlFor="search">Пошук за назвою або описом: </label>
            <Input
              id="search"
              placeholder="Введіть текст..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {" "}
            <PrimaryButton type="submit">Шукати на сервері</PrimaryButton>
          </p>
        </form>
        <p>
          <label htmlFor="category">Категорія: </label>
          <Select
            id="category"
            value={selectedCategory}
            options={categoryOptions}
            onChange={(e) => setSelectedCategory(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="zoom">Оптичний зум: </label>
          <Select
            id="zoom"
            value={selectedZoom}
            options={zoomOptions}
            onChange={(e) => setSelectedZoom(e.target.value)}
          />
        </p>
        <PrimaryButton onClick={handleReset}>Скинути фільтри</PrimaryButton>
      </fieldset>
      <hr />
      {isLoading && <Loader message="Отримання списку фотоапаратів із сервера..." />}
      {errorMessage && <p><b>{errorMessage}</b></p>}
      {!isLoading && !errorMessage && (
        <div>
          <h3>Отримано з сервера моделей: {cameras.length}</h3>
          {cameras.length === 0 ? (
            <p>За вашим запитом сервер не повернув жодного фотоапарата.</p>
          ) : (
            <div>
              {cameras.map((camera) => (
                <CameraCard key={camera.id} camera={camera} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CatalogPage;
