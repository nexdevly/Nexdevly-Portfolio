import { useEffect, useId, useRef, useState } from "react";
import { useOpticTheme } from "../context/opticThemeContext";
import { PROFILE } from "../data/portfolioData";
import { FiCrosshair, FiEye, FiLock, FiUnlock, FiUser } from "react-icons/fi";

const IRIS_FIBERS = Array.from({ length: 28 }, (_, i) => i * (360 / 28));
const OUTER_TICKS = Array.from({ length: 24 }, (_, i) => i * 15);

const InteractiveEye = ({ size = "hero", showControls = true }) => {
  const uid = useId().replace(/:/g, "");
  const { theme, themeKey, themes, setThemeKey, cycleTheme, eyeLocked, setEyeLocked } =
    useOpticTheme();

  const containerRef = useRef(null);
  const irisGroupRef = useRef(null);
  const pupilRef = useRef(null);
  const coordTextRef = useRef(null);

  const targetGaze = useRef({ x: 0, y: 0 });
  const currentGaze = useRef({ x: 0, y: 0 });
  const targetPupilScale = useRef(1);
  const currentPupilScale = useRef(1);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [scanPulse, setScanPulse] = useState(false);
  const [showPortrait, setShowPortrait] = useState(false);

  const isMini = size === "mini";
  const maxOffset = isMini ? 5.5 : 28;

  // Smooth 60fps pointer tracking + idle micro-saccades
  useEffect(() => {
    let rafId;
    let idlePhase = 0;

    const handlePointerMove = (e) => {
      if (eyeLocked || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const norm = Math.min(dist / (isMini ? 280 : 380), 1);

      targetGaze.current = {
        x: (dx / dist) * norm * maxOffset,
        y: (dy / dist) * norm * (maxOffset * 0.72),
      };

      const hoverTarget = e.target?.closest?.("a, button, [data-eye-focus]");
      targetPupilScale.current = hoverTarget ? 1.18 : 1;
    };

    const handlePointerLeave = () => {
      targetGaze.current = { x: 0, y: 0 };
      targetPupilScale.current = 1;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const tick = () => {
      if (eyeLocked) {
        idlePhase += 0.02;
        targetGaze.current = {
          x: Math.sin(idlePhase) * (isMini ? 1 : 4),
          y: Math.cos(idlePhase * 0.7) * (isMini ? 0.6 : 2.5),
        };
      }

      currentGaze.current.x += (targetGaze.current.x - currentGaze.current.x) * 0.14;
      currentGaze.current.y += (targetGaze.current.y - currentGaze.current.y) * 0.14;
      currentPupilScale.current +=
        (targetPupilScale.current - currentPupilScale.current) * 0.14;

      if (irisGroupRef.current) {
        irisGroupRef.current.setAttribute(
          "transform",
          `translate(${currentGaze.current.x.toFixed(2)}, ${currentGaze.current.y.toFixed(2)})`
        );
      }

      if (pupilRef.current) {
        const s = (isHovered ? 1.22 : currentPupilScale.current).toFixed(3);
        pupilRef.current.setAttribute("transform", `scale(${s})`);
      }

      if (coordTextRef.current && !isMini) {
        const degX = Math.round((currentGaze.current.x / maxOffset) * 45);
        const degY = Math.round((currentGaze.current.y / (maxOffset * 0.72)) * -35);
        coordTextRef.current.textContent = `X:${degX >= 0 ? "+" : ""}${degX}° Y:${
          degY >= 0 ? "+" : ""
        }${degY}°`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [eyeLocked, isHovered, isMini, maxOffset]);

  // Natural periodic blinking
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, isMini ? 5200 : 4400);
    return () => clearInterval(interval);
  }, [isMini]);

  const triggerEyeInteraction = () => {
    setIsBlinking(true);
    setScanPulse(true);
    setTimeout(() => setIsBlinking(false), 150);
    setTimeout(() => setScanPulse(false), 650);
    if (!isMini) {
      cycleTheme();
    }
  };

  if (isMini) {
    return (
      <div
        ref={containerRef}
        onClick={triggerEyeInteraction}
        title="Optic Eye — Follows cursor"
        className="relative w-10 h-10 flex items-center justify-center cursor-pointer select-none"
      >
        <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible">
          <defs>
            <clipPath id={`mini-clip-${uid}`}>
              <path
                d={
                  isBlinking
                    ? "M 6 32 Q 32 32 58 32 Q 32 32 6 32 Z"
                    : "M 6 32 Q 32 10 58 32 Q 32 54 6 32 Z"
                }
              />
            </clipPath>
            <radialGradient id={`mini-iris-${uid}`}>
              <stop offset="25%" stopColor={theme.secondary} />
              <stop offset="75%" stopColor={theme.primary} />
              <stop offset="100%" stopColor="#090D16" />
            </radialGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke={theme.primary}
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <g clipPath={`url(#mini-clip-${uid})`}>
            <rect x="4" y="8" width="56" height="48" fill="#0F172A" />
            <g ref={irisGroupRef}>
              <circle
                cx="32"
                cy="32"
                r="13"
                fill={`url(#mini-iris-${uid})`}
                stroke={theme.primary}
                strokeWidth="1.5"
              />
              <g ref={pupilRef} style={{ transformOrigin: "32px 32px" }}>
                <circle cx="32" cy="32" r="5.5" fill="#030508" />
                <circle cx="29" cy="29" r="2" fill="#FFFFFF" fillOpacity="0.9" />
              </g>
            </g>
          </g>
          <path
            d="M 6 32 Q 32 10 58 32 Q 32 54 6 32 Z"
            fill="none"
            stroke={theme.primary}
            strokeWidth="1.8"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Ambient Iris Glow */}
      <div
        className="absolute inset-8 rounded-full blur-3xl opacity-35 transition-colors duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${theme.primary}, ${theme.secondary}33, transparent 70%)`,
        }}
      />

      {/* Main Optic Chamber */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={showPortrait ? undefined : triggerEyeInteraction}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerEyeInteraction();
          }
        }}
        aria-label="Interactive Optic Eye — click to blink and cycle iris spectrum"
        className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px] flex items-center justify-center cursor-pointer group"
      >
        {/* Outer Precision HUD SVG */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <g className="animate-spin-slow" style={{ transformOrigin: "200px 200px" }}>
            <circle
              cx="200"
              cy="200"
              r="188"
              fill="none"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            {OUTER_TICKS.map((deg) => (
              <line
                key={deg}
                x1="200"
                y1="14"
                x2="200"
                y2={deg % 90 === 0 ? "26" : "20"}
                stroke={deg % 90 === 0 ? theme.primary : "rgba(148,163,184,0.35)"}
                strokeWidth={deg % 90 === 0 ? "2" : "1"}
                transform={`rotate(${deg} 200 200)`}
              />
            ))}
          </g>

          <g className="animate-spin-reverse" style={{ transformOrigin: "200px 200px" }}>
            <circle
              cx="200"
              cy="200"
              r="164"
              fill="none"
              stroke={theme.primary}
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="48 24 12 24"
            />
          </g>

          {/* Expanding Scan Pulse Ring on Click */}
          {scanPulse && (
            <circle
              cx="200"
              cy="200"
              r="150"
              fill="none"
              stroke={theme.secondary}
              strokeWidth="2.5"
              className="animate-ping"
              style={{ transformOrigin: "200px 200px" }}
            />
          )}
        </svg>

        {showPortrait ? (
          <div className="relative w-[240px] h-[240px] sm:w-[276px] sm:h-[276px] rounded-full overflow-hidden border-2 border-orange/60 bg-[#0C101C] shadow-2xl">
            <img
              src={PROFILE.heroPortraitUrl}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-0 text-center px-3">
              <p className="font-mono text-[10px] tracking-widest uppercase text-orange">
                {PROFILE.handle}
              </p>
              <p className="text-xs font-semibold text-white">
                {PROFILE.shortName}
              </p>
            </div>
          </div>
        ) : (
          <svg
            viewBox="0 0 400 400"
            className="relative w-full h-full z-10 overflow-visible"
          >
            <defs>
              <clipPath id={`eye-aperture-${uid}`}>
                <path
                  d={
                    isBlinking
                      ? "M 55 200 Q 200 201 345 200 Q 200 199 55 200 Z"
                      : "M 55 200 Q 200 92 345 200 Q 200 308 55 200 Z"
                  }
                  style={{ transition: "d 130ms cubic-bezier(0.4, 0, 0.2, 1)" }}
                />
              </clipPath>

              <radialGradient id={`sclera-${uid}`} cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#141B2D" />
                <stop offset="72%" stopColor="#0C111E" />
                <stop offset="100%" stopColor="#05070C" />
              </radialGradient>

              <radialGradient id={`iris-${uid}`} cx="50%" cy="50%" r="50%">
                <stop offset="18%" stopColor="#05070C" />
                <stop offset="36%" stopColor={theme.secondary} stopOpacity="0.92" />
                <stop offset="68%" stopColor={theme.primary} stopOpacity="0.95" />
                <stop offset="94%" stopColor="#090D16" />
                <stop offset="100%" stopColor={theme.primary} />
              </radialGradient>
            </defs>

            {/* Outer Optic Shell */}
            <circle
              cx="200"
              cy="200"
              r="142"
              fill="#070A12"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
            />

            {/* Clipped Sclera + Iris + Pupil */}
            <g clipPath={`url(#eye-aperture-${uid})`}>
              <rect
                x="50"
                y="90"
                width="300"
                height="220"
                fill={`url(#sclera-${uid})`}
              />

              {/* Subtle Circuit Grid inside Sclera */}
              <line
                x1="60"
                y1="200"
                x2="340"
                y2="200"
                stroke={theme.primary}
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <line
                x1="200"
                y1="100"
                x2="200"
                y2="300"
                stroke={theme.secondary}
                strokeOpacity="0.12"
                strokeWidth="1"
              />

              {/* Moving Iris Assembly */}
              <g ref={irisGroupRef}>
                {/* Outer Iris Glow Ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="64"
                  fill={`url(#iris-${uid})`}
                  stroke={theme.primary}
                  strokeWidth="2.2"
                />

                {/* Radial Iris Fibers */}
                {IRIS_FIBERS.map((angle) => (
                  <line
                    key={angle}
                    x1="200"
                    y1="142"
                    x2="200"
                    y2="165"
                    stroke={angle % 2 === 0 ? "#FFFFFF" : theme.secondary}
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    transform={`rotate(${angle} 200 200)`}
                  />
                ))}

                {/* Inner Tech Ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="42"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />

                {/* Reactive Pupil */}
                <g ref={pupilRef} style={{ transformOrigin: "200px 200px" }}>
                  <circle
                    cx="200"
                    cy="200"
                    r="23"
                    fill="#020306"
                    stroke={theme.secondary}
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="11"
                    fill="none"
                    stroke={theme.primary}
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                  {/* Specular Glass Catchlights */}
                  <circle cx="189" cy="188" r="6.5" fill="#FFFFFF" fillOpacity="0.92" />
                  <circle cx="212" cy="211" r="2.8" fill={theme.secondary} fillOpacity="0.85" />
                </g>
              </g>
            </g>

            {/* Luminous Almond Eyelid Outline */}
            <path
              d="M 55 200 Q 200 92 345 200 Q 200 308 55 200 Z"
              fill="none"
              stroke={theme.primary}
              strokeWidth="2.4"
              strokeOpacity="0.85"
            />
            <path
              d="M 65 200 Q 200 102 335 200"
              fill="none"
              stroke={theme.secondary}
              strokeWidth="1"
              strokeOpacity="0.45"
            />
          </svg>
        )}

        {/* Top & Bottom HUD Telemetry Labels */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0C101C]/90 border border-white/10 backdrop-blur-md flex items-center gap-2 text-[11px] font-mono text-slate-300 shadow-lg whitespace-nowrap">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: theme.primary }}
          />
          <span>{showPortrait ? "IDENTITY // BIO" : `${theme.code} // ${theme.label}`}</span>
        </div>

        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0C101C]/90 border border-white/10 backdrop-blur-md flex items-center gap-2 text-[11px] font-mono text-slate-300 shadow-lg whitespace-nowrap">
          <FiCrosshair className="text-orange" />
          <span ref={coordTextRef}>X:+0° Y:+0°</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">
            {isHovered ? "IRIS LOCKED" : eyeLocked ? "AUTO SCAN" : "TRACKING"}
          </span>
        </div>
      </div>

      {/* Interactive Optic Controls */}
      {showControls && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D111C]/90 border border-white/10">
            <span className="text-[11px] font-mono text-slate-400 mr-1">IRIS:</span>
            {Object.values(themes).map((item) => {
              const active = themeKey === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setThemeKey(item.id)}
                  title={item.label}
                  aria-label={`Switch iris theme to ${item.label}`}
                  className={`w-4 h-4 rounded-full transition-transform ${
                    active ? "scale-125 ring-2 ring-white/80" : "opacity-65 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: item.primary }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setEyeLocked((prev) => !prev)}
            className="px-3 py-1.5 rounded-full bg-[#0D111C]/90 border border-white/10 hover:border-orange/60 text-xs font-mono text-slate-300 flex items-center gap-1.5 transition"
          >
            {eyeLocked ? <FiLock className="text-orange" /> : <FiUnlock className="text-cyan-400" />}
            {eyeLocked ? "Auto Scan" : "Follow Cursor"}
          </button>

          <button
            type="button"
            onClick={() => setShowPortrait((prev) => !prev)}
            className="px-3 py-1.5 rounded-full bg-[#0D111C]/90 border border-white/10 hover:border-orange/60 text-xs font-mono text-slate-300 flex items-center gap-1.5 transition"
          >
            {showPortrait ? <FiEye className="text-orange" /> : <FiUser className="text-orange" />}
            {showPortrait ? "Optic Eye" : "Portrait"}
          </button>
        </div>
      )}
    </div>
  );
};

export default InteractiveEye;
