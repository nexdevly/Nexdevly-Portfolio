import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiCode,
  FiCompass,
  FiSearch,
  FiSend,
  FiSliders,
} from "react-icons/fi";
import { PROCESS_STEPS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [FiSearch, FiCompass, FiCode, FiSliders, FiSend];

const ProcessSection = () => {
  const sectionRef = useRef(null);
  const trackWrapRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressRatio, setProgressRatio] = useState(0.2);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const sectionEl = sectionRef.current;
    const wrapEl = trackWrapRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !wrapEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(
          0,
          trackEl.scrollWidth - (trackEl.parentElement?.clientWidth || wrapEl.clientWidth) + 40
        );

      if (getDistance() <= 0) return;

      gsap.to(trackEl, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => `+=${Math.max(getDistance(), 800)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setProgressRatio(0.2 + p * 0.8);
            const idx = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(p * PROCESS_STEPS.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const currentStep = String(activeIndex + 1).padStart(2, "0");
  const totalSteps = String(PROCESS_STEPS.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-label="Work process"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-[#030614]"
      style={{
        background:
          "radial-gradient(circle at 86% 32%, rgba(3, 174, 249, 0.16), transparent 44%), radial-gradient(circle at 14% 72%, rgba(173, 3, 253, 0.14), transparent 44%), #030614",
      }}
    >
      {/* Unified Full-Section Horizontal Track (Intro + 01-05 Cards scroll together) */}
      <div
        ref={trackWrapRef}
        className="relative w-full overflow-x-auto lg:overflow-hidden"
      >
        <div className="editorial-container">
          <div
            ref={trackRef}
            className="flex items-center gap-8 sm:gap-10 lg:gap-14 w-max will-change-transform pr-12 lg:pr-24"
          >
            {/* First Column Inside Track: (03) PROCESS Intro (scrolls out smoothly with cards) */}
            <div className="w-[300px] sm:w-[360px] lg:w-[410px] shrink-0 flex flex-col justify-center py-4">
              <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-5">
                <span className="text-[var(--accent)] mr-2">(03)</span>
                PROCESS
              </div>

              <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(3rem,5.4vw,4.75rem)] text-[var(--text-primary)]">
                How we
                <br />
                <span
                  className="font-serif italic font-normal bg-clip-text text-transparent pr-2 inline-block"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
                  }}
                >
                  work
                </span>
              </h2>

              <p className="mt-6 text-[15px] text-[var(--text-muted)] leading-[1.6] max-w-xs">
                A clear, proven agency path from first call to launch — with
                fast check-ins and zero surprises.
              </p>

              <div className="mt-8 flex items-center gap-3.5 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <span className="w-7 h-[1px] bg-[#03AEF9]/80" />
                <span>SCROLL TO EXPLORE</span>
              </div>
            </div>

            {/* Process Cards 01 - 05 */}
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.step}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-[300px] sm:w-[330px] lg:w-[345px] xl:w-[360px] shrink-0 rounded-[28px] p-[8px] border transition-colors duration-300 ${
                    isActive
                      ? "border-white/[0.14] bg-white/[0.02]"
                      : "border-white/[0.08] bg-white/[0.012] hover:border-white/[0.14]"
                  }`}
                >
                  <div className="rounded-[20px] bg-[#030b26]/95 border border-white/[0.06] p-7 sm:p-8 flex flex-col justify-between min-h-[395px] sm:min-h-[430px] h-full">
                    {/* Top Row: Circular Icon Pill + Giant Outlined Number */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="w-11 h-11 rounded-full border border-[#03AEF9]/30 bg-[#03AEF9]/[0.1] text-[#03AEF9] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>

                      <span
                        aria-hidden="true"
                        className="font-sans font-bold leading-none text-[4.5rem] sm:text-[5.25rem] tracking-[-0.04em] select-none -mt-1"
                        style={{
                          color: "transparent",
                          WebkitTextStroke: "1px rgba(255, 255, 255, 0.14)",
                        }}
                      >
                        {item.step}
                      </span>
                    </div>

                    {/* Bottom Content: Title + Summary + Hairline + Pill & Meta */}
                    <div className="mt-16">
                      <h3 className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-[var(--text-muted)] leading-[1.6]">
                        {item.summary}
                      </p>

                      <div className="mt-6 pt-5 border-t hairline flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full btn-theme-primary text-white text-[11px] font-bold leading-none whitespace-nowrap shrink-0">
                          {item.duration}
                        </span>
                        <span className="text-xs text-[var(--text-muted)] truncate">
                          {item.meta}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right-Edge Dark Vignette Fade (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-24 z-10"
          style={{
            background:
              "linear-gradient(to left, #030614 0%, rgba(3, 6, 20, 0.72) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* Bottom 01 / 05 Step Progress Footer (Pinned at Section Bottom) */}
      <div className="editorial-container mt-12 lg:mt-14">
        <div className="flex items-center gap-5">
          <div className="font-sans font-semibold text-xs tracking-[0.12em] shrink-0">
            <span className="text-[var(--text-primary)] font-semibold">
              {currentStep}
            </span>
            <span className="text-[var(--text-muted)]"> / {totalSteps}</span>
          </div>

          <div className="h-[1px] flex-1 bg-white/[0.08] relative overflow-hidden">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${Math.round(progressRatio * 100)}%`,
                background:
                  "linear-gradient(90deg, #AD03FD 0%, #2E04AB 50%, #03AEF9 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
