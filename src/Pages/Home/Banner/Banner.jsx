import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { FiArrowRight, FiArrowUpRight, FiPlay } from "react-icons/fi";
import PillButton from "../../../Components/PillButton";
import CountUpNumber from "../../../Components/CountUpNumber";
import { PROFILE } from "../../../data/portfolioData";

const STAT_SLIDES = [
  {
    value: "120",
    suffix: "+",
    caption: "Web builds & custom systems launched worldwide.",
  },
  {
    value: "130",
    suffix: "+",
    caption: "Product & UI deployments shipped in the last year.",
  },
  {
    value: "6",
    suffix: "+",
    caption: "Platforms: Wix Studio, Shopify, Squarespace & React.",
  },
  {
    value: "4.9",
    suffix: "/5",
    caption: "Average rating across global agency engagements.",
  },
];

const PLATFORM_LOGOS = [
  "Wix Studio",
  "Velo",
  "Shopify",
  "Squarespace",
  "WordPress",
  "Next.js",
  "React",
  "NexDevly",
];

const SparkleIcon = ({ className = "", gradient = false }) => {
  const gradId = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 24 24"
      fill={gradient ? `url(#sparkle-${gradId})` : "currentColor"}
      className={className}
      aria-hidden="true"
    >
      {gradient && (
        <defs>
          <linearGradient id={`sparkle-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#03AEF9" />
            <stop offset="52%" stopColor="#2E04AB" />
            <stop offset="100%" stopColor="#AD03FD" />
          </linearGradient>
        </defs>
      )}
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
};

const Banner = () => {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef(null);
  const archParallaxRef = useRef(null);
  const cardsParallaxRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % STAT_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    if (window.matchMedia("(pointer: coarse)").matches) {
      return () => ctx.revert();
    }

    let rafId;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (archParallaxRef.current) {
        archParallaxRef.current.style.transform = `translate3d(${
          current.x * 10
        }px, ${current.y * 7}px, 0)`;
      }
      if (cardsParallaxRef.current) {
        cardsParallaxRef.current.style.transform = `translate3d(${
          current.x * -13
        }px, ${current.y * -9}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  const currentStat = STAT_SLIDES[slideIdx];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-4 pb-0 lg:pt-6 min-h-[calc(100vh-84px)] flex items-end"
    >
      <div className="editorial-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1.1fr)_minmax(0,0.68fr)] gap-8 lg:gap-6 xl:gap-8 items-end">
          {/* LEFT COLUMN */}
          <div className="min-w-0 pb-12 lg:pb-16 relative z-20">
            <div className="hero-fade inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.025] backdrop-blur-md border border-white/[0.11] text-[13px] text-[#eef4ff]/90 mb-7">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Booking 2026 — Open for Agency &amp; Custom Builds</span>
            </div>

            <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3rem,5.5vw,6.35rem)] text-[#eef4ff]">
              <span className="block overflow-hidden">
                <span className="hero-line block">We build sites</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">
                  that{" "}
                  <span className="font-serif italic font-normal text-[#7cc4ff] tracking-[-0.02em] text-[1.06em]">
                    refuse
                  </span>{" "}
                  to
                </span>
              </span>
              <span className="block overflow-hidden pb-3">
                <span className="hero-line block">
                  be{" "}
                  <span className="relative inline-block font-serif italic font-normal text-[#03AEF9] tracking-[-0.02em] text-[1.06em]">
                    ignored.
                    <svg
                      viewBox="0 0 240 18"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-4 text-[#03AEF9]"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 11C68 4 164 3 236 9"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M30 15C96 11 168 11 218 13"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeOpacity="0.65"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-fade mt-5 text-[16px] sm:text-[17px] text-[#eef4ff]/75 max-w-[500px] leading-[1.6]">
              A full-service digital design &amp; engineering agency. NexDevly
              crafts Wix Studio &amp; Velo systems, Shopify stores, Squarespace
              sites, and AI-powered React experiences built to grow.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
              <PillButton to="/contact" variant="primary">
                Start a project
              </PillButton>
              <PillButton
                to="/work"
                variant="secondary"
                icon={<FiPlay className="w-3 h-3 ml-0.5" />}
                iconPosition="left"
              >
                Explore work
              </PillButton>
            </div>

            {/* Bottom Overlapping Capsule Stack */}
            <div className="hero-fade mt-10 flex items-center gap-4 relative">
              <div className="flex items-center -space-x-2.5">
                {[
                  { label: "ND", bg: "bg-[#030E52] text-[#eef4ff]" },
                  { label: "VL", bg: "bg-[#AD03FD] text-white" },
                  { label: "SH", bg: "bg-[#2E04AB] text-white" },
                  { label: "+", bg: "bg-[#03AEF9] text-white" },
                ].map((badge) => (
                  <span
                    key={badge.label}
                    className={`w-9 h-9 rounded-full border border-[#030614] text-[11px] font-bold flex items-center justify-center ${badge.bg}`}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
              <div className="text-[13px] leading-snug">
                <p className="text-[#eef4ff] font-semibold">
                  <CountUpNumber value="120+" duration={1300} /> web builds &amp; systems shipped
                </p>
                <p className="text-[#eef4ff]/60">
                  NexDevly Agency • Design • Develop • Grow
                </p>
              </div>
              <SparkleIcon gradient className="hidden sm:block w-7 h-7 opacity-85 ml-auto" />
            </div>
          </div>

          {/* CENTER COLUMN: Wide Fluid Arched Frame */}
          <div className="min-w-0 flex justify-center self-end w-full">
            <div
              ref={archParallaxRef}
              className="hero-fade relative w-full max-w-[460px] lg:max-w-none"
            >
              {/* Outer Offset Arch Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3.5 -top-3.5 bottom-0 rounded-t-[999px] border border-white/[0.1] border-b-0"
              />

              {/* Main Inner Arch Frame */}
              <div
                data-cursor="view"
                className="relative rounded-t-[999px] overflow-hidden h-[460px] sm:h-[540px] lg:h-[620px] xl:h-[660px] border border-white/[0.12] border-b-0"
              >
                <img
                  src={PROFILE.heroPortraitUrl}
                  alt="NexDevly Agency — Design, UI Architecture & Development Studio"
                  className="w-full h-full object-cover object-[center_45%] select-none"
                />
                {/* Cool brand perimeter vignette blending into #030614 */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, transparent 40%, rgba(3, 14, 82, 0.72) 82%, rgba(3, 6, 20, 0.94) 100%), linear-gradient(180deg, rgba(46, 4, 171, 0.24) 0%, transparent 46%, rgba(3, 6, 20, 0.95) 100%)",
                  }}
                />
              </div>

              {/* Overlapping Rotating Circular Stamp on Left Edge */}
              <Link
                to="/work"
                aria-label="Explore agency work"
                className="group absolute -left-4 sm:-left-10 top-[62%] -translate-y-1/2 w-[98px] h-[98px] rounded-full bg-[#030E52]/95 border border-white/[0.15] backdrop-blur-md flex items-center justify-center shadow-2xl"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-orbit"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id={`arch-stamp-${uid}`}
                      d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text
                    fill="rgba(238,244,255,0.84)"
                    fontSize="7.2"
                    fontWeight="600"
                    letterSpacing="1.8"
                  >
                    <textPath href={`#arch-stamp-${uid}`}>
                      NEXDEVLY • DESIGN • DEVELOP • GROW •
                    </textPath>
                  </text>
                </svg>
                <span className="w-10 h-10 rounded-full btn-theme-primary text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
                  <FiArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Two Stacked Dual-Bezel Glass Cards */}
          <div
            ref={cardsParallaxRef}
            className="min-w-0 space-y-4 hero-fade pb-12 lg:pb-16 relative"
          >
            {/* Top Dual-Bezel Glowing Stat Card */}
            <div className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md">
              <div
                className="relative rounded-[20px] border border-white/[0.08] overflow-hidden p-6 min-h-[260px] flex flex-col justify-between"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 72% 24%, rgba(3, 174, 249, 0.36), rgba(173, 3, 253, 0.30) 34%, rgba(46, 4, 171, 0.34) 58%, rgba(3, 6, 20, 0.96) 88%), linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)",
                  backgroundSize: "100% 100%, 26px 100%",
                }}
              >
                {/* Top 4 Step Bars */}
                <div className="grid grid-cols-4 gap-2">
                  {STAT_SLIDES.map((s, idx) => (
                    <button
                      key={s.caption}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show metric ${idx + 1}`}
                      className={`h-[2px] rounded-full transition-colors ${
                        idx === slideIdx ? "bg-white/90" : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>

                {/* Big Number + Compact Superscript + Caption */}
                <div className="pt-16">
                  <div className="font-sans font-bold text-[58px] tracking-[-0.04em] text-[var(--text-primary)] leading-none flex items-start">
                    <CountUpNumber
                      value={currentStat.value}
                      replayKey={slideIdx}
                      duration={950}
                    />
                    <span className="text-[var(--accent)] text-[28px] font-bold leading-none mt-1 ml-0.5">
                      {currentStat.suffix}
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] text-[var(--text-primary)]/[0.68] leading-relaxed">
                    {currentStat.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Dual-Bezel Trusted Platforms Marquee Card */}
            <Link
              to="/services"
              className="block rounded-[28px] p-[9px] border border-white/[0.11] hover:border-[#03AEF9]/60 bg-white/[0.02] backdrop-blur-md transition-colors group"
            >
              <div
                className="rounded-[20px] border border-white/[0.08] p-5"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(3, 14, 82, 0.72) 0%, rgba(3, 6, 20, 0.9) 100%)",
                }}
              >
                <div className="flex items-center justify-between text-[13px] font-semibold text-[var(--text-primary)] mb-5">
                  <span>Trusted &amp; built with</span>
                  <FiArrowRight className="w-4 h-4 text-[var(--accent)] group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Two-Row Edge-Masked Platform Strip */}
                <div
                  className="overflow-hidden space-y-3"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent, black 16%, black 84%, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent, black 16%, black 84%, transparent)",
                  }}
                >
                  <div className="marquee-inner items-center gap-6 text-[13px] font-semibold tracking-wide text-[#eef4ff]/75">
                    {[...PLATFORM_LOGOS.slice(0, 4), ...PLATFORM_LOGOS.slice(0, 4)].map(
                      (logo, idx) => (
                        <span
                          key={`r1-${logo}-${idx}`}
                          className={`whitespace-nowrap transition-colors hover:text-white ${
                            idx % 2 === 1
                              ? "font-serif italic font-normal text-[16px]"
                              : "uppercase tracking-wider text-[12px]"
                          }`}
                        >
                          {logo}
                        </span>
                      )
                    )}
                  </div>

                  <div
                    className="marquee-inner items-center gap-6 text-[13px] font-semibold tracking-wide text-[#eef4ff]/65"
                    style={{ animationDirection: "reverse", animationDuration: "24s" }}
                  >
                    {[...PLATFORM_LOGOS.slice(4), ...PLATFORM_LOGOS.slice(4)].map(
                      (logo, idx) => (
                        <span
                          key={`r2-${logo}-${idx}`}
                          className={`whitespace-nowrap transition-colors hover:text-white ${
                            idx % 2 === 0
                              ? "font-serif italic font-normal text-[16px]"
                              : "uppercase tracking-wider text-[12px]"
                          }`}
                        >
                          {logo}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </Link>

            <SparkleIcon
              gradient
              className="pointer-events-none hidden lg:block w-11 h-11 opacity-75 absolute -bottom-2 -right-3"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
