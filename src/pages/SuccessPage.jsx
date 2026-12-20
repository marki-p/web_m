import React from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import PrimaryButton from "../components/ui/PrimaryButton";
import { formatPrice } from "../utils/format";

const SuccessPage = () => {
  const location = useLocation();
  const customer = location.state?.customer;
  const items = location.state?.items || [];
  const totalSum = location.state?.totalSum;
  const orderId = location.state?.orderId;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-[#242424] bg-[#171717] p-6 sm:p-8 space-y-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/50 to-transparent" />

        <div className="flex flex-col items-center text-center space-y-3">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[#3ECF8E]/40 bg-[#3ECF8E]/15 shadow-[0_0_32px_-4px_rgba(62,207,142,0.5)]"
          >
            <CheckCircle2 className="h-7 w-7 text-[#3ECF8E]" strokeWidth={1.75} />
          </motion.div>
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
              Замовлення оформлено
            </h2>
            <p className="text-sm text-[#A0A0A0]">
              Дякуємо за покупку!
            </p>
          </div>
          {orderId && (
            <span className="inline-flex items-center rounded-md border border-[#2E2E2E] bg-[#0F0F0F] px-3 py-1 text-xs font-medium tabular-nums text-[#FAFAFA]">
              Номер замовлення: #{orderId}
            </span>
          )}
        </div>

        {customer && (
          <div className="rounded-xl border border-[#242424] bg-[#0F0F0F] p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6E]">
              Деталі замовлення
            </h3>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div>
                <p className="text-[#6E6E6E]">Отримувач</p>
                <p className="mt-0.5 font-medium text-[#FAFAFA]">
                  {customer.firstName} {customer.lastName}
                </p>
              </div>
              <div>
                <p className="text-[#6E6E6E]">Email</p>
                <p className="mt-0.5 font-medium text-[#FAFAFA]">{customer.email}</p>
              </div>
              <div>
                <p className="text-[#6E6E6E]">Телефон</p>
                <p className="mt-0.5 font-medium tabular-nums text-[#FAFAFA]">
                  {customer.phone}
                </p>
              </div>
              <div>
                <p className="text-[#6E6E6E]">Поштовий індекс</p>
                <p className="mt-0.5 font-medium tabular-nums text-[#FAFAFA]">
                  {customer.zipCode}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[#6E6E6E]">Адреса доставки</p>
                <p className="mt-0.5 font-medium text-[#FAFAFA]">
                  {customer.deliveryAddress}
                </p>
              </div>
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#242424] pt-4 space-y-2">
                <p className="text-xs font-medium text-[#A0A0A0]">Замовлені товари</p>
                <ul className="space-y-1.5 text-xs">
                  {items.map((item) => {
                    const itemKey = item.cartItemId || `${item.id}_${item.memory}`;
                    return (
                      <li
                        key={itemKey}
                        className="flex items-center justify-between gap-2 text-[#A0A0A0]"
                      >
                        <span className="truncate">
                          {item.name} ({item.memory} МБ) — {item.quantity} шт.
                        </span>
                        <span className="shrink-0 font-medium tabular-nums text-[#FAFAFA]">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {totalSum !== undefined && (
              <div className="flex items-baseline justify-between border-t border-[#242424] pt-3">
                <span className="text-xs text-[#A0A0A0]">Разом</span>
                <span className="text-lg font-semibold tabular-nums text-[#3ECF8E]">
                  {formatPrice(totalSum)}
                </span>
              </div>
            )}
          </div>
        )}

        <p className="text-center text-xs text-[#6E6E6E]">
          Менеджер зв&apos;яжеться з вами найближчим часом.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/catalog">
            <PrimaryButton variant="primary" size="md">
              До каталогу
            </PrimaryButton>
          </Link>
          <Link to="/">
            <PrimaryButton variant="secondary" size="md">
              На головну
            </PrimaryButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
