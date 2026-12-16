import { useId } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const CtaSection = () => {
  const uid = useId().replace(/:/g, "");

  return (
    <section
      aria-label="Start a project call to action"
      className="relative py-24 lg:py-32 border-t hairline overflow-hidden bg-[#030614]"
      style={{
        background:
          "radial-gradient(circle at 82% 52%, rgba(3, 174, 249, 0.16), transparent 36%), radial-gradient(circle at 18% 58%, rgba(173, 3, 253, 0.14), transparent 40%), #030614",
      }}
    >
      <div className="editorial-container relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
        {/* Left Display Invitation */}
        <div className="max-w-3xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] mb-5">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="leading-[0.94] tracking-[-0.04em]">
            <span className="block font-display font-bold text-[clamp(3.1rem,6.4vw,5.7rem)] text-[#eef4ff]">
              Let&apos;s make it{" "}
            </span>
            <span
              className="inline-block font-serif italic font-normal text-[clamp(3.3rem,6.9vw,6.2rem)] bg-clip-text text-transparent pr-2 mt-1"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
              }}
            >
              unforgettable.
            </span>
          </h2>

          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-8 inline-flex items-center gap-2.5 text-sm font-medium text-[#eef4ff]/[0.85] hover:text-[#03AEF9] transition-colors group"
          >
            <span>{PROFILE.email}</span>
            <FiArrowRight className="w-4 h-4 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Right Rotating Circular Stamp & Glowing Orb CTA */}
        <div className="flex md:justify-end pr-0 lg:pr-8 shrink-0">
          <Link
            to="/contact"
            aria-label="Start a project with NexDevly"
            className="group relative w-[160px] h-[160px] sm:w-[176px] sm:h-[176px] flex items-center justify-center"
          >
            {/* Ambient Brand Glow Halo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(circle, rgba(3, 174, 249, 0.45), rgba(173, 3, 253, 0.38), rgba(46, 4, 171, 0.35) 72%)",
              }}
            />

            {/* Orbiting Circular Stamp Ring */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full animate-orbit"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={`cta-orbit-${uid}`}
                  d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>
              <text
                fill="rgba(238, 244, 255, 0.84)"
                fontSize="6.5"
                fontWeight="600"
                letterSpacing="4.85"
              >
                <textPath href={`#cta-orbit-${uid}`} textLength="278" lengthAdjust="spacing">
                  • START A PROJECT • START A PROJECT
                </textPath>
              </text>
            </svg>

            {/* Center Glowing Violet-Blue Gradient Orb */}
            <span className="relative z-10 w-[86px] h-[86px] sm:w-[94px] sm:h-[94px] rounded-full btn-theme-primary text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <FiArrowUpRight className="w-6 h-6 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
