import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [mode, setMode] = useState("default"); // 'default' | 'pointer' | 'view'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const insideModal = Boolean(e.target?.closest?.('[role="dialog"]'));
      const viewEl = !insideModal && e.target?.closest?.('[data-cursor="view"]');
      if (viewEl) {
        setMode("view");
        return;
      }
      const interactiveEl = e.target?.closest?.(
        "a, button, input, textarea, select, [role='button']"
      );
      setMode(interactiveEl ? "pointer" : "default");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`pointer-events-none fixed top-0 left-0 z-[95] hidden lg:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {mode === "view" ? (
        <span className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[#030614] text-[11px] font-semibold uppercase tracking-widest shadow-lg">
          View
        </span>
      ) : (
        <span
          className={`block rounded-full transition-all duration-200 ${
            mode === "pointer"
              ? "w-7 h-7 bg-[var(--accent)]/25 border border-[var(--accent)] scale-110"
              : "w-2.5 h-2.5 bg-[var(--accent)] shadow-[0_0_16px_rgba(3,174,249,0.85)]"
          }`}
        />
      )}
    </div>
  );
};

export default CustomCursor;
