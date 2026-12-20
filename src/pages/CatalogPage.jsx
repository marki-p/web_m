import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, RotateCcw, AlertCircle } from "lucide-react";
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
  { value: "Компактний", label: "Компактний" },
];

const zoomOptions = [
  { value: "all", label: "Будь-який зум" },
  { value: "8", label: "Від 8x" },
  { value: "10", label: "Від 10x" },
  { value: "14", label: "Від 14x" },
  { value: "18", label: "Від 18x" },
];

const CatalogPage = () => {
  const [cameras, setCameras] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [lastSubmittedSearch, setLastSubmittedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedZoom, setSelectedZoom] = useState("all");

  const isSearchDirty = searchQuery !== lastSubmittedSearch;

  const loadCameras = async (
    search = searchQuery,
    category = selectedCategory,
    zoom = selectedZoom
  ) => {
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
      setErrorMessage(
        "Помилка зв'язку з сервером API. Переконайтеся, що бекенд запущено."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCameras();
  }, [selectedCategory, selectedZoom]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setLastSubmittedSearch(searchQuery);
    loadCameras();
  };

  const handleReset = () => {
    setSearchQuery("");
    setLastSubmittedSearch("");
    setSelectedCategory("all");
    setSelectedZoom("all");
    loadCameras("", "all", "all");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#242424] pb-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA]">
            Каталог
          </h2>
          {!isLoading && !errorMessage && (
            <p className="mt-1.5 text-xs text-[#6E6E6E]">
              Моделей:{" "}
              <span className="tabular-nums font-medium text-[#A0A0A0]">
                {cameras.length}
              </span>
            </p>
          )}
        </div>
      </div>

      <motion.div
        animate={
          isSearchDirty
            ? { scale: 1.24, rotate: 5.5, marginTop: 64, marginBottom: 88 }
            : { scale: 1, rotate: 0, marginTop: 0, marginBottom: 0 }
        }
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className={`relative z-20 rounded-xl border bg-[#171717]/95 backdrop-blur-sm p-4 sm:p-5 transition-colors duration-200 ${
          isSearchDirty ? "border-[#3ECF8E]/45" : "border-[#242424]"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/30 to-transparent" />
        </div>

        <div className="grid gap-3 lg:grid-cols-12 lg:items-end">
          <form onSubmit={handleSearchSubmit} className="lg:col-span-5">
            <label
              htmlFor="search"
              className="mb-1.5 block text-[11px] font-medium text-[#6E6E6E]"
            >
              Пошук
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6E]"
                  strokeWidth={1.75}
                />
                <Input
                  id="search"
                  placeholder="Введіть назву або опис..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <PrimaryButton type="submit" variant="primary" size="md">
                <Search className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Шукати</span>
              </PrimaryButton>
            </div>
          </form>

          <div className="lg:col-span-3">
            <label
              htmlFor="category"
              className="mb-1.5 block text-[11px] font-medium text-[#6E6E6E]"
            >
              Категорія
            </label>
            <Select
              id="category"
              value={selectedCategory}
              options={categoryOptions}
              onChange={(e) => setSelectedCategory(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="zoom"
              className="mb-1.5 block text-[11px] font-medium text-[#6E6E6E]"
            >
              Зум
            </label>
            <Select
              id="zoom"
              value={selectedZoom}
              options={zoomOptions}
              onChange={(e) => setSelectedZoom(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <PrimaryButton
              variant="secondary"
              size="md"
              onClick={handleReset}
              className="w-full"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#A0A0A0]" strokeWidth={1.75} />
              <span>Скинути</span>
            </PrimaryButton>
          </div>
        </div>
      </motion.div>

      {isLoading && <Loader message="Завантаження..." />}

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#F87171]/25 bg-[#F87171]/10 px-4 py-3 text-sm text-[#FCA5A5]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#F87171]" strokeWidth={1.75} />
          <span>{errorMessage}</span>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <>
          {cameras.length === 0 ? (
            <div className="rounded-xl border border-[#242424] bg-[#171717] px-6 py-14 text-center">
              <p className="text-sm text-[#A0A0A0]">
                За вашим запитом сервер не повернув жодного фотоапарата.
              </p>
              <div className="mt-4">
                <PrimaryButton variant="secondary" size="sm" onClick={handleReset}>
                  Скинути
                </PrimaryButton>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cameras.map((camera, index) => (
                <motion.div
                  key={camera.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(index * 0.04, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <CameraCard camera={camera} />
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CatalogPage;
