import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../redux/cartSlice";
import PrimaryButton from "../components/ui/PrimaryButton";
import RunawayWrapper from "../components/RunawayWrapper";
import { getCameraImage } from "../utils/cameraImages";
import { formatPrice } from "../utils/format";

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalSum = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-[#242424] bg-[#171717] p-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#0F0F0F]">
            <ShoppingBag className="h-5 w-5 text-[#6E6E6E]" strokeWidth={1.75} />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Кошик</h2>
            <p className="text-sm text-[#A0A0A0]">Кошик порожній.</p>
          </div>
          <Link to="/catalog" className="inline-block pt-1">
            <PrimaryButton variant="primary">До каталогу</PrimaryButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] pb-5">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Кошик
        </h2>
        <RunawayWrapper>
          <PrimaryButton
            variant="ghost"
            size="sm"
            onClick={() => dispatch(clearCart())}
            className="hover:border-[#F87171]/25 hover:bg-[#F87171]/10 hover:text-[#FCA5A5]"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Очистити</span>
          </PrimaryButton>
        </RunawayWrapper>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#242424] bg-[#171717]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#242424] bg-[#0F0F0F] text-xs font-medium text-[#6E6E6E]">
              <tr>
                <th className="px-5 py-3.5">Товар</th>
                <th className="px-4 py-3.5">Ціна</th>
                <th className="px-4 py-3.5">Кількість</th>
                <th className="px-4 py-3.5">Сума</th>
                <th className="px-5 py-3.5 text-right">Дії</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242424]">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                  const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
                  return (
                    <motion.tr
                      key={itemKey}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.2 }}
                      className="transition-colors hover:bg-[#1C1C1C]/60"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-4">
                          <Link
                            to={`/catalog/${item.id}`}
                            className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-[#242424] bg-[#0F0F0F]"
                          >
                            <img
                              src={getCameraImage(item)}
                              alt={item.name}
                              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </Link>
                          <div className="min-w-0">
                            <Link
                              to={`/catalog/${item.id}`}
                              className="font-medium text-[#FAFAFA] hover:text-[#3ECF8E] transition-colors"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#6E6E6E]">
                              {item.category} · {item.memory} МБ
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 tabular-nums text-[#A0A0A0]">
                        {formatPrice(item.price)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="inline-flex items-center rounded-md border border-[#2E2E2E] bg-[#0F0F0F]">
                          <motion.button
                            type="button"
                            aria-label="Зменшити кількість"
                            whileTap={{ scale: 0.85 }}
                            onClick={() => dispatch(decreaseQuantity(itemKey))}
                            className="flex h-8 w-8 items-center justify-center text-[#A0A0A0] transition-colors hover:text-[#FAFAFA] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </motion.button>
                          <motion.span
                            key={item.quantity}
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 450, damping: 24 }}
                            className="min-w-[32px] text-center text-xs font-semibold tabular-nums text-[#FAFAFA]"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button
                            type="button"
                            aria-label="Збільшити кількість"
                            whileTap={{ scale: 0.85 }}
                            onClick={() => dispatch(increaseQuantity(itemKey))}
                            className="flex h-8 w-8 items-center justify-center text-[#A0A0A0] transition-colors hover:text-[#FAFAFA] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </motion.button>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold tabular-nums text-[#FAFAFA]">
                        {formatPrice(item.price * item.quantity)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex justify-end">
                          <RunawayWrapper>
                            <PrimaryButton
                              variant="danger"
                              size="sm"
                              ariaLabel="Видалити"
                              title="Видалити"
                              onClick={() => dispatch(removeFromCart(itemKey))}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                            </PrimaryButton>
                          </RunawayWrapper>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <div className="relative overflow-hidden flex flex-col justify-between gap-4 rounded-xl border border-[#242424] bg-[#171717] p-6 sm:flex-row sm:items-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/35 to-transparent" />
        <div>
          <p className="text-xs text-[#6E6E6E]">Разом</p>
          <p className="mt-0.5 text-2xl font-semibold tabular-nums tracking-tight text-[#FAFAFA]">
            {formatPrice(totalSum)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/catalog">
            <PrimaryButton variant="secondary" size="md">
              До каталогу
            </PrimaryButton>
          </Link>
          <Link to="/checkout">
            <PrimaryButton
              variant="primary"
              size="lg"
              className="h-14 px-10 text-base font-semibold"
            >
              <span>Замовити</span>
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </PrimaryButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
