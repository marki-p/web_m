import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp, ShieldCheck, Aperture } from "lucide-react";

const HomePage = () => {
  const [showMore, setShowMore] = useState(false);

  const handleToggleMore = () => {
    const next = !showMore;
    setShowMore(next);
    if (next) {
      setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth",
        });
      }, 220);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-20">
      <section className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="h-0.5 w-12 rounded-full bg-[#3ECF8E]" />

          <h2 className="text-4xl font-semibold tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
            Професійна фототехніка
          </h2>

          <p className="max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Широкий асортимент цифрових, бездзеркальних та дзеркальних фотоапаратів
            з офіційною гарантією якості від світових виробників.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#3ECF8E]/[0.06] blur-2xl" />
            <Link
              to="/catalog"
              className="group relative block overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#171717] transition-colors duration-300 hover:border-[#3ECF8E]/45"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0F0F0F]">
                <img
                  src="/images/cameras/camera-1.jpg"
                  alt="До каталогу"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/55 transition-colors duration-300 group-hover:bg-[#0A0A0A]/45" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="inline-flex items-center gap-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
                    <span>До каталогу</span>
                    <ArrowRight className="h-7 w-7 text-[#3ECF8E]" strokeWidth={2} />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden rounded-2xl border border-[#242424] bg-gradient-to-b from-[#191919] to-[#131313]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3ECF8E]/40 to-transparent" />

        <button
          type="button"
          onClick={handleToggleMore}
          className="flex w-full flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10 text-left transition-colors duration-200 hover:bg-[#1E1E1E]/60 cursor-pointer"
        >
          <div className="max-w-2xl space-y-2.5">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA]">
              Про нас
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#B4B4B4]">
              Ми спеціалізуємося на постачанні якісної фототехніки для початківців
              та досвідчених професіоналів по всій території України.
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 text-lg font-medium text-[#3ECF8E]">
            <span>{showMore ? "Менше" : "Більше"}</span>
            {showMore ? (
              <ChevronUp className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
            )}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#242424]"
            >
              <div className="grid gap-5 p-6 sm:p-8 md:grid-cols-2">
                <div className="rounded-xl border border-[#2A2A2A] bg-[#121212]/90 p-7 sm:p-8 space-y-4 transition-colors duration-200 hover:border-[#363636]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3ECF8E]/40 bg-[#3ECF8E]/15">
                    <Aperture className="h-6 w-6 text-[#3ECF8E]" strokeWidth={1.75} />
                  </div>
                  <h4 className="text-base font-semibold text-[#FAFAFA]">
                    Поради щодо вибору матриці та оптики
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A0A0A0]">
                    Повнокадрові сенсори (Full Frame) забезпечують максимальний динамічний
                    діапазон і чудову якість при слабкому освітленні. Камери з кроп-сенсором
                    (APS-C) пропонують компактність та зручність для щоденного використання і подорожей.
                  </p>
                </div>

                <div className="rounded-xl border border-[#2A2A2A] bg-[#121212]/90 p-7 sm:p-8 space-y-4 transition-colors duration-200 hover:border-[#363636]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/15">
                    <ShieldCheck className="h-6 w-6 text-[#38BDF8]" strokeWidth={1.75} />
                  </div>
                  <h4 className="text-base font-semibold text-[#FAFAFA]">
                    Сервісне обслуговування
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A0A0A0]">
                    Кожен фотоапарат проходить передпродажне тестування матриці та механізму
                    затвора. Ми надаємо кваліфіковану технічну підтримку та офіційне сервісне обслуговування.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default HomePage;
