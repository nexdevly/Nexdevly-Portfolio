import { useEffect, useRef, useState } from "react";

const parseMetric = (raw) => {
  const str = String(raw ?? "");
  const match = str.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numPart, suffix] = match;
  const target = parseFloat(numPart);
  if (Number.isNaN(target)) return null;

  const dotIndex = numPart.indexOf(".");
  const decimals = dotIndex >= 0 ? numPart.length - dotIndex - 1 : 0;
  const minDigits =
    decimals === 0 && numPart.startsWith("0") && numPart.length > 1
      ? numPart.length
      : 0;

  return { prefix, target, decimals, minDigits, suffix };
};

const formatValue = (current, parsed) => {
  if (!parsed) return "";
  const { prefix, decimals, minDigits, suffix } = parsed;
  let formatted =
    decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
  if (minDigits > 0) {
    formatted = formatted.padStart(minDigits, "0");
  }
  return `${prefix}${formatted}${suffix}`;
};

const CountUpNumber = ({
  value,
  duration = 1250,
  replayKey = "",
  className = "",
}) => {
  const parsed = parseMetric(value);
  const elRef = useRef(null);
  const rafRef = useRef(null);
  const inViewRef = useRef(false);

  const [display, setDisplay] = useState(() =>
    parsed ? formatValue(0, parsed) : String(value ?? "")
  );

  useEffect(() => {
    const node = elRef.current;
    const currentParsed = parseMetric(value);

    if (!currentParsed) {
      setDisplay(String(value ?? ""));
      return undefined;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(formatValue(currentParsed.target, currentParsed));
      return undefined;
    }

    const startAnimation = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      let startTime = null;

      const tick = (now) => {
        if (startTime === null) startTime = now;
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.max(0, Math.min(elapsed / duration, 1));
        // Smooth easeOutExpo curve for snappy final settle
        const eased =
          progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.max(0, currentParsed.target * eased);
        setDisplay(formatValue(current, currentParsed));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setDisplay(formatValue(currentParsed.target, currentParsed));
          rafRef.current = null;
        }
      };

      setDisplay(formatValue(0, currentParsed));
      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!inViewRef.current) {
              inViewRef.current = true;
              startAnimation();
            }
          } else {
            inViewRef.current = false;
            if (rafRef.current) {
              cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    if (node) {
      observer.observe(node);
    }

    // Immediate run if slide/key changes while already visible
    if (inViewRef.current) {
      startAnimation();
    }

    return () => {
      observer.disconnect();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [value, duration, replayKey]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};

export default CountUpNumber;
