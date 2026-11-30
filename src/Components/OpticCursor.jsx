import { useEffect, useRef, useState } from "react";
import { useOpticTheme } from "../context/opticThemeContext";

const OpticCursor = () => {
  const { reticleEnabled, theme } = useOpticTheme();
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!reticleEnabled) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      const interactive = Boolean(
        e.target?.closest?.("a, button, input, textarea, [role='button']")
      );
      setActive(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const animate = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reticleEnabled]);

  if (!reticleEnabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[90] hidden lg:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-4 -mt-4 rounded-full transition-[width,height,margin,border-color] duration-200"
        style={{
          width: active ? "40px" : "30px",
          height: active ? "40px" : "30px",
          marginLeft: active ? "-20px" : "-15px",
          marginTop: active ? "-20px" : "-15px",
          border: `1.5px solid ${active ? theme.secondary : theme.primary}`,
          opacity: active ? 0.9 : 0.48,
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full"
        style={{ backgroundColor: theme.primary }}
      />
    </div>
  );
};

export default OpticCursor;
