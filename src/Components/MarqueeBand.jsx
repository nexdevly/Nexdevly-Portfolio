import {
  MARQUEE_ITEMS,
  MARQUEE_SECONDARY_ITEMS,
} from "../data/portfolioData";

const DiamondSparkle = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2Z" />
  </svg>
);

const MarqueeBand = () => {
  // Duplicate exact identical halves so CSS translate3d(-50%, 0, 0) wraps seamlessly
  const primaryHalf = MARQUEE_ITEMS;
  const secondaryHalf = [...MARQUEE_SECONDARY_ITEMS, ...MARQUEE_SECONDARY_ITEMS];

  return (
    <section
      aria-label="Core capabilities marquee"
      className="relative py-5 sm:py-7 overflow-hidden select-none bg-[#030614]"
    >
      {/* Seamless NexDevly brand ambient glow that fades to #030614 at both edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 72% at 38% 54%, rgba(3, 174, 249, 0.18), transparent 72%), radial-gradient(ellipse 48% 68% at 74% 48%, rgba(173, 3, 253, 0.22), transparent 72%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
        }}
      />

      <div className="relative flex items-center justify-center min-h-[108px] sm:min-h-[128px]">
        {/* Back Dark Midnight Serif Italic Ribbon (GPU-composited reverse track) */}
        <div
          className="absolute inset-x-[-8%] z-10 rotate-[2.4deg] py-3 sm:py-4 border-y border-white/[0.1]"
          style={{
            background:
              "linear-gradient(90deg, rgba(3, 6, 20, 0.96) 0%, rgba(3, 14, 82, 0.95) 50%, rgba(3, 6, 20, 0.96) 100%)",
          }}
        >
          <div className="marquee-inner-reverse items-center">
            {[0, 1].map((dupIdx) => (
              <div
                key={`sec-half-${dupIdx}`}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center"
              >
                {secondaryHalf.map((label, idx) => (
                  <div
                    key={`sec-${dupIdx}-${label}-${idx}`}
                    className="flex items-center gap-7 sm:gap-9 pr-7 sm:pr-9 font-serif italic font-normal tracking-[-0.01em] text-[25px] sm:text-[31px] lg:text-[36px] leading-none text-[#a5d8ff] whitespace-nowrap"
                  >
                    <span>{label}</span>
                    <DiamondSparkle className="w-3.5 h-3.5 text-[#03AEF9] shrink-0" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Front Violet-Indigo-Cyan Gradient Ribbon (#AD03FD -> #2E04AB -> #03AEF9) */}
        <div
          className="relative z-20 w-[114%] -rotate-[3.2deg] py-3.5 sm:py-[18px] text-white shadow-[0_16px_38px_rgba(0,0,0,0.68)]"
          style={{
            background:
              "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #030E52 62%, #03AEF9 100%)",
          }}
        >
          <div className="marquee-inner items-center">
            {[0, 1].map((dupIdx) => (
              <div
                key={`pri-half-${dupIdx}`}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center"
              >
                {primaryHalf.map((label, idx) => (
                  <div
                    key={`pri-${dupIdx}-${label}-${idx}`}
                    className="flex items-center gap-7 sm:gap-9 pr-7 sm:pr-9 font-sans font-bold tracking-[-0.025em] text-[28px] sm:text-[34px] lg:text-[40px] leading-none whitespace-nowrap"
                  >
                    <span>{label}</span>
                    <DiamondSparkle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7ee2ff] shrink-0" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueeBand;
