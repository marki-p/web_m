import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, ShoppingBag, AlertCircle } from "lucide-react";
import { addToCart } from "../redux/cartSlice";
import PrimaryButton from "../components/ui/PrimaryButton";
import Select from "../components/ui/Select";
import Loader from "../components/ui/Loader";
import { fetchCameraById } from "../api/cameraService";
import {
  getSelectedMemoryOption,
  toMemorySelectOptions,
} from "../utils/cameraMemory";
import { getCameraImage } from "../utils/cameraImages";
import { formatPrice } from "../utils/format";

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
          price: selectedOption.price,
        })
      );
      setAddedMessage(true);
      setTimeout(() => setAddedMessage(false), 1600);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Loader message="Завантаження..." />
      </div>
    );
  }

  if (errorMessage || !camera) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-md rounded-xl border border-[#242424] bg-[#171717] p-6 text-center space-y-4">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#F87171]/10">
            <AlertCircle className="h-5 w-5 text-[#F87171]" strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#FAFAFA]">Помилка</h2>
            <p className="mt-1 text-sm text-[#A0A0A0]">
              {errorMessage || "Фотоапарат не знайдено."}
            </p>
          </div>
          <Link to="/catalog" className="inline-block">
            <PrimaryButton variant="secondary">Повернутися</PrimaryButton>
          </Link>
        </div>
      </div>
    );
  }

  const selectOptions = toMemorySelectOptions(camera);
  const imageSrc = getCameraImage(camera);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm sm:text-base font-medium text-[#A0A0A0] transition-colors hover:bg-[#171717] hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Повернутися</span>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-[#3ECF8E]/[0.05] blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-[#242424] bg-[#171717]">
              <div className="aspect-[4/3] overflow-hidden bg-[#0F0F0F]">
                <img
                  src={imageSrc}
                  alt={camera.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl border border-[#242424] bg-[#171717] p-6 space-y-5">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/35 to-transparent" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center rounded-md border border-[#2E2E2E] bg-[#0F0F0F] px-2.5 py-0.5 text-[11px] font-medium text-[#A0A0A0]">
                {camera.category}
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                {camera.name}
              </h2>
              <p className="text-2xl font-semibold tabular-nums tracking-tight text-[#3ECF8E]">
                {formatPrice(selectedOption.price)}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6E]">
                Характеристики
              </h3>
              <div className="divide-y divide-[#242424] rounded-xl border border-[#242424] bg-[#0F0F0F] px-4 text-xs">
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E6E]">Категорія</span>
                  <span className="font-medium text-[#FAFAFA]">{camera.category}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E6E]">Тип сенсора</span>
                  <span className="font-medium text-[#FAFAFA]">{camera.sensor}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E6E]">Оптичний зум</span>
                  <span className="font-medium tabular-nums text-[#FAFAFA]">
                    {camera.zoom}x
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor={`item-memory-${camera.id}`}
                className="mb-1.5 block text-xs font-medium text-[#A0A0A0]"
              >
                Об&apos;єм пам&apos;яті
              </label>
              <Select
                id={`item-memory-${camera.id}`}
                value={String(selectedOption.memory)}
                options={selectOptions}
                onChange={(e) => setSelectedMemory(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#A0A0A0]">Опис</p>
              <p className="text-sm leading-relaxed text-[#A0A0A0]">
                {camera.description}
              </p>
            </div>

            <div className="pt-2">
              <PrimaryButton
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="h-12 w-full text-base"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {addedMessage ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 500, damping: 26 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" strokeWidth={2.25} />
                      <span>Додано</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                      <span>Додати до кошика</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
