import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, LogOut, X } from "lucide-react";
import { clearAuthUser, getAuthUserEmail } from "../utils/auth";
import { logoutUser } from "../api/authService";
import { resetCartState, dismissLevelUp, addToCart } from "../redux/cartSlice";
import { cn } from "../utils/cn";
import { getCameraImage } from "../utils/cameraImages";
import { formatPrice } from "../utils/format";
import FireworksCanvas from "./FireworksCanvas";

const STAGE1_MS = 2600;
const STAGE2_MS = 6500;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  const levelUpEvent = useSelector((state) => state.cart.levelUpEvent);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const userEmail = getAuthUserEmail();

  const cartButtonRef = useRef(null);
  const [celebrationPhase, setCelebrationPhase] = useState(1);

  const prevCountRef = useRef(totalCount);
  const [pulseKey, setPulseKey] = useState(0);
  const [cartPulse, setCartPulse] = useState(false);

  useEffect(() => {
    if (!levelUpEvent) {
      setCelebrationPhase(1);
      return undefined;
    }

    setCelebrationPhase(1);

    const stage2Timer = setTimeout(() => {
      setCelebrationPhase(2);
    }, STAGE1_MS);

    const closeTimer = setTimeout(() => {
      dispatch(dismissLevelUp());
    }, STAGE1_MS + STAGE2_MS);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        dispatch(dismissLevelUp());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(stage2Timer);
      clearTimeout(closeTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [levelUpEvent, dispatch]);

  useEffect(() => {
    if (totalCount > prevCountRef.current) {
      setPulseKey((k) => k + 1);
      setCartPulse(true);
      const timer = setTimeout(() => setCartPulse(false), 850);
      prevCountRef.current = totalCount;
      return () => clearTimeout(timer);
    }
    prevCountRef.current = totalCount;
  }, [totalCount]);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // ignore network error on logout
    }
    clearAuthUser();
    dispatch(resetCartState());
    navigate("/login", { replace: true });
  };

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-30 border-b border-[#242424] bg-[#121212]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6 lg:gap-8">
          <Link to={userEmail ? "/" : "/login"} className="inline-flex items-center">
            <motion.span
              whileHover={{ skewX: -6, rotate: -1.5 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              className="inline-block whitespace-nowrap text-3xl sm:text-4xl font-semibold tracking-tight leading-none text-[#FAFAFA]"
            >
              Фотоапарати
            </motion.span>
          </Link>

          {userEmail && (
            <nav className="hidden md:flex items-center gap-1">
              {[
                { to: "/", label: "Головна", active: isActive("/") },
                { to: "/catalog", label: "Каталог", active: isActive("/catalog") },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                    item.active
                      ? "text-[#FAFAFA]"
                      : "text-[#A0A0A0] hover:text-[#FAFAFA]"
                  )}
                >
                  {item.active && (
                    <motion.span
                      layoutId="header-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg border border-[#2E2E2E] bg-[#1C1C1C]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>

        {userEmail ? (
          <div className="flex items-center gap-2 sm:gap-2.5">
            <motion.div
              whileHover={{ y: -1, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:block"
            >
              <Link
                to="/checkout"
                className={cn(
                  "inline-flex h-10 items-center rounded-lg border px-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap",
                  isActive("/checkout")
                    ? "border-[#3ECF8E]/45 bg-[#1C1C1C] text-[#FAFAFA]"
                    : "border-[#2E2E2E] bg-[#171717] text-[#FAFAFA] hover:border-[#363636] hover:bg-[#1C1C1C]"
                )}
              >
                Замовити
              </Link>
            </motion.div>

            <div className="relative" ref={cartButtonRef}>
              <AnimatePresence>
                {pulseKey > 0 && cartPulse && (
                  <>
                    <motion.span
                      key={`bloom-${pulseKey}`}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: [0, 0.95, 0], scale: [0.95, 1.08, 1.02] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute -inset-2 rounded-xl bg-gradient-to-r from-[#3ECF8E]/60 via-[#38BDF8]/50 to-[#3ECF8E]/60 blur-md"
                    />
                    <motion.span
                      key={`border-${pulseKey}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute -inset-[2px] rounded-[10px] bg-gradient-to-r from-[#3ECF8E] via-[#38BDF8] to-[#3ECF8E]"
                    />
                    <motion.span
                      key={`ring-${pulseKey}`}
                      initial={{ opacity: 0.8, scale: 1 }}
                      animate={{ opacity: 0, scale: 1.3 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-lg border border-[#3ECF8E]/80"
                    />
                  </>
                )}
              </AnimatePresence>

              <motion.div
                key={`hop-${pulseKey}`}
                animate={
                  pulseKey > 0
                    ? {
                        y: [0, -7, 1, 0],
                        scale: [1, 1.09, 0.98, 1],
                        rotate: [0, -2, 1.5, 0],
                      }
                    : { y: 0, scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -1, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                className="relative z-10"
              >
                <Link
                  to="/cart"
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap",
                    isActive("/cart")
                      ? "border-[#3ECF8E]/45 bg-[#1C1C1C] text-[#FAFAFA]"
                      : "border-[#2E2E2E] bg-[#171717] text-[#FAFAFA] hover:border-[#363636] hover:bg-[#1C1C1C]"
                  )}
                >
                  <ShoppingBag className="h-4 w-4 text-[#3ECF8E]" strokeWidth={1.75} />
                  <span>Кошик</span>
                  <motion.span
                    key={totalCount}
                    initial={pulseKey > 0 ? { scale: 1 } : false}
                    animate={
                      pulseKey > 0
                        ? { scale: [1, 1.45, 0.95, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums transition-colors duration-200",
                      cartPulse
                        ? "bg-[#3ECF8E] text-[#0A0A0A]"
                        : "bg-[#242424] text-[#FAFAFA]"
                    )}
                  >
                    {totalCount}
                  </motion.span>
                </Link>
              </motion.div>
            </div>

            <div className="hidden lg:inline-flex h-10 items-center gap-2 rounded-lg border border-[#242424] bg-[#0F0F0F] px-3.5 text-xs text-[#A0A0A0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" />
              <span className="max-w-[150px] truncate">{userEmail}</span>
            </div>

            <motion.button
              type="button"
              onClick={handleLogout}
              whileHover={{ y: -1, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium text-[#A0A0A0] transition-colors duration-150 hover:border-[#F87171]/25 hover:bg-[#F87171]/10 hover:text-[#FCA5A5] cursor-pointer"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Вийти</span>
            </motion.button>
          </div>
        ) : (
          <nav className="flex items-center gap-2.5">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/login"
                className={cn(
                  "inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium transition-colors",
                  isActive("/login")
                    ? "bg-[#1C1C1C] text-[#FAFAFA]"
                    : "text-[#A0A0A0] hover:bg-[#1C1C1C] hover:text-[#FAFAFA]"
                )}
              >
                Вхід
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/register"
                className={cn(
                  "inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium transition-colors",
                  isActive("/register")
                    ? "border-[#363636] bg-[#1C1C1C] text-[#FAFAFA]"
                    : "border-[#2E2E2E] bg-[#171717] text-[#FAFAFA] hover:border-[#363636]"
                )}
              >
                Реєстрація
              </Link>
            </motion.div>
          </nav>
        )}
      </div>

      {userEmail && (
        <div className="flex md:hidden items-center gap-1.5 overflow-x-auto border-t border-[#242424] bg-[#121212] px-4 py-2">
          <Link
            to="/"
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium",
              isActive("/") ? "bg-[#1C1C1C] text-[#FAFAFA]" : "text-[#A0A0A0]"
            )}
          >
            Головна
          </Link>
          <Link
            to="/catalog"
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium",
              isActive("/catalog") ? "bg-[#1C1C1C] text-[#FAFAFA]" : "text-[#A0A0A0]"
            )}
          >
            Каталог
          </Link>
          <Link
            to="/checkout"
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium",
              isActive("/checkout") ? "bg-[#1C1C1C] text-[#FAFAFA]" : "text-[#A0A0A0]"
            )}
          >
            Замовити
          </Link>
        </div>
      )}

      {typeof document !== "undefined" &&
        levelUpEvent &&
        createPortal(
          <div
            key={`${levelUpEvent.id}-${celebrationPhase}`}
            className="cart-screen-shake fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#060908]/95"
          >
            {/* Dual counter-rotating laser rays */}
            <div
              className="cart-rays-spin pointer-events-none absolute h-[135vmax] w-[135vmax] opacity-35 will-change-transform"
              style={{
                background:
                  celebrationPhase === 1
                    ? "repeating-conic-gradient(from 0deg, rgba(62,207,142,0.32) 0deg 5deg, transparent 5deg 16deg)"
                    : "repeating-conic-gradient(from 0deg, rgba(255,46,99,0.34) 0deg 5deg, transparent 5deg 16deg)",
              }}
            />
            <div
              className="cart-rays-spin-reverse pointer-events-none absolute h-[135vmax] w-[135vmax] opacity-30 will-change-transform"
              style={{
                background:
                  celebrationPhase === 1
                    ? "repeating-conic-gradient(from 8deg, rgba(250,204,21,0.24) 0deg 4deg, transparent 4deg 20deg)"
                    : "repeating-conic-gradient(from 8deg, rgba(255,138,0,0.28) 0deg 4deg, transparent 4deg 20deg)",
              }}
            />

            {/* Orbiting neon dashed energy rings */}
            <div
              className={cn(
                "cart-orbit-ring pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border-2 border-dashed will-change-transform",
                celebrationPhase === 1 ? "border-[#38BDF8]/45" : "border-[#FF8A00]/55"
              )}
            />
            <div
              className={cn(
                "cart-orbit-ring pointer-events-none absolute h-[92vmin] w-[92vmin] rounded-full border-2 border-dotted will-change-transform",
                celebrationPhase === 1 ? "border-[#FACC15]/40" : "border-[#D946EF]/50"
              )}
            />

            {/* 60fps Canvas Fireworks + Warp-speed particles */}
            <FireworksCanvas variant={celebrationPhase === 1 ? "stage1" : "stage2"} />

            {/* Multi-wave fast shockwaves */}
            {(celebrationPhase === 1
              ? [
                  { delay: "0ms", border: "#3ECF8E" },
                  { delay: "80ms", border: "#FACC15" },
                  { delay: "160ms", border: "#38BDF8" },
                  { delay: "240ms", border: "#A855F7" },
                  { delay: "320ms", border: "#FB7185" },
                  { delay: "400ms", border: "#FAFAFA" },
                ]
              : [
                  { delay: "0ms", border: "#FF2E63" },
                  { delay: "80ms", border: "#FF8A00" },
                  { delay: "160ms", border: "#FACC15" },
                  { delay: "240ms", border: "#D946EF" },
                  { delay: "320ms", border: "#FB7185" },
                  { delay: "400ms", border: "#FAFAFA" },
                ]
            ).map((ring, idx) => (
              <div
                key={idx}
                style={{ animationDelay: ring.delay, borderColor: ring.border }}
                className="cart-shockwave pointer-events-none absolute h-48 w-48 rounded-full border-[3px] will-change-transform"
              />
            ))}

            {/* Opening impact flash */}
            <div
              className={cn(
                "cart-flash pointer-events-none absolute inset-0 bg-gradient-to-br",
                celebrationPhase === 1
                  ? "from-[#3ECF8E]/60 via-[#FAFAFA]/40 to-[#FACC15]/50"
                  : "from-[#FF2E63]/65 via-[#FAFAFA]/40 to-[#FF8A00]/55"
              )}
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => dispatch(dismissLevelUp())}
              aria-label="Закрити"
              className="absolute right-6 top-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-[#FAFAFA] transition-colors hover:border-[#3ECF8E] hover:text-[#3ECF8E]"
            >
              <X className="h-5 w-5" />
            </button>

            {celebrationPhase === 1 ? (
              /* STAGE 1: 720° NOSCOPE — ДОДАНО В КОШИК! + КІЛЬКІСТЬ */
              <div
                onClick={() => {
                  dispatch(dismissLevelUp());
                  navigate("/cart");
                }}
                className="cart-noscope-enter relative z-10 flex h-[82vh] w-[88vw] max-w-5xl cursor-pointer flex-col items-center justify-center rounded-3xl p-[4px] will-change-transform"
              >
                <div
                  className="cart-gradient-animate pointer-events-none absolute inset-0 rounded-3xl"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #3ECF8E, #38BDF8, #FACC15, #A855F7, #FB7185, #3ECF8E)",
                  }}
                />
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-8 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0E1713] via-[#11131A] to-[#0B120F] px-6 text-center">
                  <div className="cart-hype-pop">
                    <h2 className="cart-gradient-animate bg-gradient-to-r from-[#3ECF8E] via-[#FACC15] via-[#38BDF8] to-[#F472B6] bg-clip-text text-5xl font-black uppercase tracking-tight text-transparent sm:text-8xl">
                      ДОДАНО В КОШИК!
                    </h2>
                  </div>

                  <div className="cart-badge-pop inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#3ECF8E] via-[#38BDF8] to-[#FACC15] px-12 py-4 text-5xl font-black tabular-nums text-[#08100C] sm:text-7xl">
                    {totalCount}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/5">
                    <div className="cart-bar-countdown h-full w-full origin-left bg-gradient-to-r from-[#3ECF8E] via-[#38BDF8] to-[#FACC15]" />
                  </div>
                </div>
              </div>
            ) : (
              /* STAGE 2: CLICKBAIT UPSELL — КУПИТИ ЩЕ (ЦІНА) + ОСТАННІЙ ТОВАР */
              <div className="cart-noscope-stage2 relative z-10 flex max-h-[90vh] w-[92vw] max-w-5xl flex-col items-center justify-center rounded-3xl p-[4px] will-change-transform">
                <div
                  className="cart-gradient-animate pointer-events-none absolute inset-0 rounded-3xl"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #FF2E63, #FF8A00, #FACC15, #D946EF, #FF2E63)",
                  }}
                />
                <div className="relative flex w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1A0B12] via-[#170F0A] to-[#120918] px-5 py-7 text-center sm:px-10 sm:py-9">
                  {/* Clickbait badges row 1 */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <span className="cart-badge-pop rounded-full bg-[#FF2E63] px-4 py-1 text-xs font-black uppercase tracking-wider text-white sm:text-sm">
                      ДВА ПО ЦІНІ ТРЬОХ!
                    </span>
                    <span className="cart-hype-pop rounded-full bg-[#FACC15] px-4 py-1 text-xs font-black uppercase tracking-wider text-[#120A00] sm:text-sm">
                      ЗНИЖКА +200%
                    </span>
                    <span className="cart-badge-pop rounded-full bg-[#D946EF] px-4 py-1 text-xs font-black uppercase tracking-wider text-white sm:text-sm">
                      ТІЛЬКИ СЬОГОДНІ — ДОРОЖЧЕ!
                    </span>
                  </div>

                  {/* Last added item image + name */}
                  {levelUpEvent.item && (
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7">
                      <div className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl border-2 border-[#FF8A00] bg-black sm:h-48 sm:w-64">
                        <img
                          src={getCameraImage(levelUpEvent.item)}
                          alt={levelUpEvent.item.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-md bg-[#FF2E63] px-2 py-0.5 text-[11px] font-black uppercase text-white">
                          ХІТ СЕЗОНУ
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#FACC15] px-2 py-0.5 text-[11px] font-black uppercase text-[#120A00]">
                          {levelUpEvent.item.memory} ГБ
                        </span>
                      </div>

                      <div className="flex flex-col items-center sm:items-start">
                        <span className="text-xs font-black uppercase tracking-[0.22em] text-[#FF8A00]">
                          999% КЕШБЕК (0 ₴) · ЗАЛИШИЛОСЬ 999 ШТ.
                        </span>
                        <h3 className="mt-1.5 text-2xl font-black tracking-tight text-[#FAFAFA] sm:text-4xl">
                          {levelUpEvent.item.name}
                        </h3>
                        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#FB7185]">
                          СХВАЛЕНО КІБЕРСПОРТОМ · БЕЗКОШТОВНА ПЕРЕПЛАТА
                        </p>
                      </div>
                    </div>
                  )}

                  {/* BIG CLICKBAIT BUY AGAIN BUTTON */}
                  {levelUpEvent.item && (
                    <div className="cart-hype-pop mt-1">
                      <button
                        type="button"
                        onClick={() => dispatch(addToCart(levelUpEvent.item))}
                        className="cart-gradient-animate cursor-pointer rounded-2xl px-8 py-5 text-2xl font-black uppercase tracking-wide text-[#0D0608] transition-transform active:scale-95 sm:px-12 sm:py-6 sm:text-4xl"
                        style={{
                          backgroundImage:
                            "linear-gradient(135deg, #FACC15, #FF8A00, #FF2E63, #FACC15)",
                        }}
                      >
                        КУПИТИ ЩЕ ({formatPrice(levelUpEvent.item.price)})
                      </button>
                    </div>
                  )}

                  {/* Auto-close progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/5">
                    <div className="cart-bar-countdown-stage2 h-full w-full origin-left bg-gradient-to-r from-[#FF2E63] via-[#FF8A00] to-[#FACC15]" />
                  </div>
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </header>
  );
};

export default Header;
