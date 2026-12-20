import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingBag, ArrowUpRight } from "lucide-react";
import { addToCart } from "../redux/cartSlice";
import PrimaryButton from "./ui/PrimaryButton";
import Select from "./ui/Select";
import {
  getSelectedMemoryOption,
  toMemorySelectOptions,
} from "../utils/cameraMemory";
import { getCameraImage } from "../utils/cameraImages";
import { formatPrice } from "../utils/format";

const CameraCard = ({ camera }) => {
  const dispatch = useDispatch();
  const selectOptions = toMemorySelectOptions(camera);
  const [selectedMemory, setSelectedMemory] = useState(
    selectOptions[0]?.value ?? String(camera.memory)
  );
  const [justAdded, setJustAdded] = useState(false);

  const selectedOption = getSelectedMemoryOption(camera, selectedMemory);
  const imageSrc = getCameraImage(camera);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...camera,
        memory: selectedOption.memory,
        price: selectedOption.price,
      })
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className="group relative flex flex-col rounded-xl border border-[#242424] bg-[#171717] transition-colors duration-200 hover:border-[#363636] hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)]"
    >
      <Link
        to={`/catalog/${camera.id}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-t-xl border-b border-[#242424] bg-[#0F0F0F]"
      >
        <img
          src={imageSrc}
          alt={camera.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/65 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-md border border-[#2E2E2E] bg-[#121212]/85 px-2 py-0.5 text-[11px] font-medium text-[#FAFAFA] backdrop-blur-sm">
            {camera.category}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <span className="rounded-md border border-[#2E2E2E] bg-[#121212]/85 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#A0A0A0] backdrop-blur-sm">
            {camera.zoom}x
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/catalog/${camera.id}`} className="min-w-0 flex-1">
            <h4 className="truncate text-base font-semibold tracking-tight text-[#FAFAFA] transition-colors group-hover:text-[#3ECF8E]">
              {camera.name}
            </h4>
          </Link>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A0A0A0]">
          {camera.description}
        </p>

        <div className="mt-4 space-y-3 pt-2">
          <div>
            <label
              htmlFor={`memory-${camera.id}`}
              className="mb-1.5 block text-[11px] font-medium text-[#6E6E6E]"
            >
              Об&apos;єм пам&apos;яті
            </label>
            <Select
              id={`memory-${camera.id}`}
              value={String(selectedOption.memory)}
              options={selectOptions}
              onChange={(e) => setSelectedMemory(e.target.value)}
            />
          </div>

          <div className="flex items-baseline justify-between border-t border-[#242424] pt-3">
            <span className="text-xs text-[#6E6E6E]">Ціна</span>
            <span className="text-lg font-semibold tabular-nums tracking-tight text-[#FAFAFA]">
              {formatPrice(selectedOption.price)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <Link to={`/catalog/${camera.id}`} className="flex-1">
            <PrimaryButton variant="secondary" size="md" className="h-11 w-full">
              <span>Детальніше</span>
              <ArrowUpRight className="h-4 w-4 text-[#A0A0A0]" strokeWidth={1.75} />
            </PrimaryButton>
          </Link>
          <PrimaryButton
            variant="primary"
            size="md"
            onClick={handleAddToCart}
            className="h-11 flex-[1.45] text-sm font-semibold"
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ type: "spring", stiffness: 500, damping: 26 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="h-4 w-4" strokeWidth={2.25} />
                  <span>Додано</span>
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  <span>До кошика</span>
                </motion.span>
              )}
            </AnimatePresence>
          </PrimaryButton>
        </div>
      </div>
    </motion.article>
  );
};

export default CameraCard;
