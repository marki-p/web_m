import React, { useCallback, useEffect, useRef, useState } from "react";

const TRIGGER_RADIUS_PX = 50;
const JUMP_DISTANCE_PX = 85;
const VIEWPORT_PADDING_PX = 16;
const MAX_SIZE_MULTIPLIER = 5;
const MAX_EVADES = 5;
const EVADE_COOLDOWN_MS = 300;
const TRANSITION_MS = 460;

const FUNNY_POSES = [
  { rotate: 360, scale: 1.28 },
  { rotate: -180, scale: 0.65 },
  { rotate: 540, scale: 1.42 },
  { rotate: 180, scale: 0.72 },
  { rotate: 720, scale: 1.25 },
];

const RunawayWrapper = ({ children, className = "" }) => {
  const buttonRef = useRef(null);
  const evadeCountRef = useRef(0);
  const lastEvadeAtRef = useRef(0);
  const homeRectRef = useRef(null);
  const translateRef = useRef({ x: 0, y: 0 });

  const [fixedHome, setFixedHome] = useState(null);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [pose, setPose] = useState({ rotate: 0, scale: 1 });
  const [hopKey, setHopKey] = useState(0);
  const [isExhausted, setIsExhausted] = useState(false);

  const evadeFromPoint = useCallback(
    (mx, my) => {
      if (isExhausted) return;

      const now = Date.now();
      if (now - lastEvadeAtRef.current < EVADE_COOLDOWN_MS) return;
      lastEvadeAtRef.current = now;

      if (evadeCountRef.current >= MAX_EVADES) {
        setIsExhausted(true);
        translateRef.current = { x: 0, y: 0 };
        setTranslate({ x: 0, y: 0 });
        setPose({ rotate: 0, scale: 1 });
        setHopKey((k) => k + 1);
        setTimeout(() => {
          setFixedHome(null);
          homeRectRef.current = null;
        }, TRANSITION_MS);
        return;
      }

    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const home = homeRectRef.current || {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };

    const maxOffsetX = home.width * MAX_SIZE_MULTIPLIER;
    const maxOffsetY = home.height * MAX_SIZE_MULTIPLIER;

    const minTranslateX = Math.max(
      -maxOffsetX,
      VIEWPORT_PADDING_PX - home.left
    );
    const maxTranslateX = Math.min(
      maxOffsetX,
      window.innerWidth - home.width - VIEWPORT_PADDING_PX - home.left
    );
    const minTranslateY = Math.max(
      -maxOffsetY,
      VIEWPORT_PADDING_PX - home.top
    );
    const maxTranslateY = Math.min(
      maxOffsetY,
      window.innerHeight - home.height - VIEWPORT_PADDING_PX - home.top
    );

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    let vx = cx - mx;
    let vy = cy - my;
    let len = Math.hypot(vx, vy);

    if (len < 0.001) {
      const angle = Math.random() * Math.PI * 2;
      vx = Math.cos(angle);
      vy = Math.sin(angle);
      len = 1;
    }

    const nx = vx / len;
    const ny = vy / len;
    const current = translateRef.current;

    let nextX = current.x + nx * JUMP_DISTANCE_PX;
    let nextY = current.y + ny * JUMP_DISTANCE_PX;

    // If hitting the 5x boundary or viewport edge, bounce back in the opposite direction toward center
    if (nextX < minTranslateX || nextX > maxTranslateX) {
      nextX = current.x - nx * JUMP_DISTANCE_PX;
    }
    if (nextY < minTranslateY || nextY > maxTranslateY) {
      nextY = current.y - ny * JUMP_DISTANCE_PX;
    }

    nextX = Math.min(Math.max(nextX, minTranslateX), maxTranslateX);
    nextY = Math.min(Math.max(nextY, minTranslateY), maxTranslateY);

    // If still too close to cursor at the boundary, pull back toward original center (0, 0)
    const nextCx = home.left + nextX + home.width / 2;
    const nextCy = home.top + nextY + home.height / 2;
    if (Math.hypot(nextCx - mx, nextCy - my) < TRIGGER_RADIUS_PX + 20) {
      nextX = Math.min(Math.max(-current.x * 0.6, minTranslateX), maxTranslateX);
      nextY = Math.min(Math.max(-current.y * 0.6, minTranslateY), maxTranslateY);
    }

    const nextTranslate = { x: nextX, y: nextY };
    translateRef.current = nextTranslate;

    const stepIndex = evadeCountRef.current;
    evadeCountRef.current += 1;
    const nextPose = FUNNY_POSES[stepIndex % FUNNY_POSES.length];

    setHopKey((k) => k + 1);

    if (!homeRectRef.current) {
      homeRectRef.current = home;
      setFixedHome(home);
      requestAnimationFrame(() => {
        setTranslate(nextTranslate);
        setPose(nextPose);
      });
    } else {
      setTranslate(nextTranslate);
      setPose(nextPose);
    }
  }, [isExhausted]);

  useEffect(() => {
    if (isExhausted) return undefined;

    const handleMouseMove = (e) => {
      const el = buttonRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const dist = Math.hypot(dx, dy);

      if (dist <= TRIGGER_RADIUS_PX) {
        evadeFromPoint(e.clientX, e.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [evadeFromPoint, isExhausted]);

  return (
    <div
      className={`inline-flex ${className}`}
      style={
        fixedHome
          ? { width: fixedHome.width, height: fixedHome.height }
          : undefined
      }
    >
      <div
        ref={buttonRef}
        onMouseEnter={(e) => {
          if (!isExhausted) evadeFromPoint(e.clientX, e.clientY);
        }}
        onClickCapture={(e) => {
          if (!isExhausted) {
            e.preventDefault();
            e.stopPropagation();
            evadeFromPoint(e.clientX, e.clientY);
          }
        }}
        style={
          fixedHome
            ? {
                position: "fixed",
                left: fixedHome.left,
                top: fixedHome.top,
                zIndex: 90,
                transform: `translate3d(${translate.x}px, ${translate.y}px, 0)`,
                transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1.24, 0.36, 1)`,
                willChange: "transform",
              }
            : {
                position: "relative",
                transform: "translate3d(0, 0, 0)",
                transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1.24, 0.36, 1)`,
              }
        }
        className="inline-flex"
      >
        <div
          key={hopKey}
          className={hopKey > 0 ? "runaway-hop inline-flex" : "inline-flex"}
        >
          <div
            style={{
              transform: `rotate(${pose.rotate}deg) scale(${pose.scale})`,
              transition: `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1.24, 0.36, 1)`,
              willChange: "transform",
            }}
            className="inline-flex"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RunawayWrapper;
