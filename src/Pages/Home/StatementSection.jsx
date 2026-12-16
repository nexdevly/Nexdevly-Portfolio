import { useEffect, useId, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import PillButton from "../../Components/PillButton";
import CountUpNumber from "../../Components/CountUpNumber";
import ThreeCrimsonBlob from "../../Components/ThreeCrimsonBlob";

const PILLARS = [
  {
    id: "01",
    title: "Wix Studio, Velo & Any CMS",
    description:
      "Every project starts with clean CMS structure, dynamic dataset filtering, and custom Velo logic tailored to real workflows.",
    to: "/services",
  },
  {
    id: "02",
    title: "Shopify, Squarespace & Craft",
    description:
      "Typography, custom Liquid/CSS sections, and motion get obsessive attention so storefronts stand apart.",
    to: "/services",
  },
  {
    id: "03",
    title: "AI-Powered React & Speed",
    description:
      "We pair AI-accelerated workflows with React.js & Next.js architecture engineered for speed, conversion, and scale.",
    to: "/work",
  },
];

const STATEMENT_METRICS = [
  { value: "4", suffix: "yrs", label: "Engineering digital systems" },
  { value: "120", suffix: "+", label: "Projects & systems launched" },
  { value: "6", suffix: "+", label: "CMS & code ecosystems" },
];

const SparkleIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
  </svg>
);

const StatementSection = () => {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-scrub-word",
        { color: "rgba(238, 244, 255, 0.2)" },
        {
          color: "#eef4ff",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-statement-block",
            start: "top 80%",
            end: "bottom 52%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderWords = (text, extraClass = "") =>
    text.split(" ").map((word, idx) => (
      <span
        key={`${word}-${idx}`}
        className={`about-scrub-word inline-block mr-[0.24em] ${extraClass}`}
      >
        {word}
      </span>
    ));

  return (
    <section
      ref={containerRef}
      className="relative pt-20 lg:pt-28 pb-10 lg:pb-12 overflow-hidden border-t hairline"
      style={{
        background:
          "linear-gradient(to bottom, transparent 82%, #030614 100%), radial-gradient(circle at 8% 58%, rgba(3, 174, 249, 0.24), transparent 44%), radial-gradient(circle at 95% 60%, rgba(173, 3, 253, 0.24), transparent 40%), #030614",
      }}
    >
      <div className="editorial-container relative z-10">
        {/* Top Eyebrow Bar with Long Hairline */}
        <div className="flex items-center gap-6 mb-14 lg:mb-16">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            <span className="text-[var(--accent)] mr-2">(01)</span>
            ABOUT NEXDEVLY
          </div>
          <div className="h-px flex-1 bg-white/[0.1]" />
          <div className="hidden sm:block text-xs font-sans font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            NEXDEVLY AGENCY — DESIGN • DEVELOP • GROW
          </div>
        </div>

        {/* Oversized Editorial Statement with Inline Pill & Sparkle Circle */}
        <div className="about-statement-block max-w-[1260px]">
          <p className="font-display font-semibold tracking-[-0.035em] leading-[1.08] text-[clamp(2rem,4.45vw,4.35rem)]">
            <span className="text-[#eef4ff]">We are a </span>
            <span
              className="font-serif italic font-normal bg-clip-text text-transparent pr-1 inline-block"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
              }}
            >
              focused, senior
            </span>{" "}
            <span className="text-[#eef4ff]">team </span>
            <span
              aria-hidden="true"
              className="inline-block align-middle mx-1.5 w-16 sm:w-24 h-7 sm:h-10 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #AD03FD 0%, #2E04AB 48%, #03AEF9 100%)",
              }}
            />{" "}
            {renderWords("of")}
            {renderWords("Wix Studio, Velo, Shopify and AI builders —")}
            {renderWords("turning bold ideas into brands people")}
            <span className="about-scrub-word font-serif italic font-normal inline-block mr-[0.22em]">
              feel
            </span>
            <span
              aria-hidden="true"
              className="btn-theme-primary inline-flex align-middle mx-1.5 w-9 h-9 sm:w-11 sm:h-11 rounded-full text-white items-center justify-center"
            >
              <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>{" "}
            {renderWords("long before they explain them.")}
          </p>
        </div>

        {/* Middle 2-Column Grid: Left Arched 3D Sculptural Blob + Right Intro & 01-03 Rows */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Arched 3D Blob Container */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[540px] xl:max-w-[560px]">
              {/* Rotating Circular Badge Top-Right */}
              <div className="absolute -top-5 right-6 sm:right-10 z-20 w-[100px] h-[100px] rounded-full bg-[#030E52]/95 border border-white/[0.15] backdrop-blur-md flex items-center justify-center shadow-2xl">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-orbit"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id={`about-stamp-${uid}`}
                      d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text
                    fill="rgba(238,244,255,0.82)"
                    fontSize="7.0"
                    fontWeight="600"
                    letterSpacing="1.8"
                  >
                    <textPath href={`#about-stamp-${uid}`}>
                      NEXDEVLY • DESIGN • DEVELOP • GROW •
                    </textPath>
                  </text>
                </svg>
                <span className="w-9 h-9 rounded-full btn-theme-primary text-white flex items-center justify-center">
                  <SparkleIcon className="w-4 h-4" />
                </span>
              </div>

              {/* Arched Vertical-Grid Chamber with 3D Morphing Cobalt-Violet Orb */}
              <div
                className="relative rounded-t-[999px] rounded-b-[22px] border border-white/[0.11] overflow-hidden h-[470px] sm:h-[540px] lg:h-[580px]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 45%, rgba(46, 4, 171, 0.42), rgba(3, 14, 82, 0.45) 42%, rgba(3, 6, 20, 0.96) 78%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px)",
                  backgroundSize: "100% 100%, 38px 100%",
                }}
              >
                <ThreeCrimsonBlob />

                {/* Tilted Orbital Ellipse Rings */}
                <svg
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="200"
                    cy="205"
                    rx="176"
                    ry="56"
                    transform="rotate(-14 200 205)"
                    fill="none"
                    stroke="rgba(3, 174, 249, 0.38)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="200"
                    cy="205"
                    rx="182"
                    ry="50"
                    transform="rotate(11 200 205)"
                    fill="none"
                    stroke="rgba(173, 3, 253, 0.34)"
                    strokeWidth="0.9"
                  />
                  <circle cx="48" cy="232" r="6" fill="#03AEF9" />
                </svg>

                {/* Bottom-Left AGENCY FOUNDED 2022 */}
                <div className="absolute bottom-6 left-7 z-10 pointer-events-none">
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    AGENCY FOUNDED
                  </p>
                  <div className="font-sans font-bold text-4xl sm:text-5xl text-[var(--accent)] leading-none mt-1">
                    <CountUpNumber value="2022" duration={1200} />
                  </div>
                </div>
              </div>

              {/* Bottom-Right Overlapping Currently Crafting Glass Badge */}
              <div className="rounded-[20px] p-[6px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md absolute -bottom-3 -right-2 sm:-right-3 z-20">
                <div className="noir-card !rounded-[14px] !outline-none px-4 py-3">
                  <div className="flex items-center gap-2 text-[10px] font-sans font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>CURRENTLY CRAFTING</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-primary)]">
                    <span className="font-semibold">NEXDEVLY.</span>{" "}
                    <span className="text-[var(--text-muted)]">Next.js &amp; AI</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Intro Paragraph + 01-03 Interactive Hairline Rows */}
          <div className="lg:col-span-6">
            <p className="text-[16px] sm:text-[18px] text-[var(--text-muted)] leading-[1.6] max-w-xl mb-10">
              No bloated templates, no junior hand-offs. At NexDevly you work
              directly with the specialists designing and engineering your product
              — from first CMS blueprint and Velo logic to final AI-tuned code.
            </p>

            <div className="border-t hairline">
              {PILLARS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="group py-6 sm:py-7 border-b hairline flex items-center justify-between gap-6 transition-colors"
                >
                  <div className="flex items-start gap-6">
                    <span className="font-sans font-semibold text-xs text-[var(--accent)] pt-1.5">
                      {item.id}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-muted)] max-w-lg leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span className="w-10 h-10 rounded-full border border-white/[0.14] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white text-[var(--text-muted)] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-45">
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Oversized Stats + CTA Row */}
        <div className="mt-16 pt-12 border-t hairline">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-white/[0.08]">
            {STATEMENT_METRICS.map((item, idx) => (
              <div
                key={item.label}
                className={idx > 0 ? "lg:pl-12" : "lg:pr-12"}
              >
                <div className="font-sans font-bold tracking-[-0.04em] leading-none text-[clamp(3rem,5vw,4.5rem)] text-[var(--text-primary)] flex items-start min-h-[1em]">
                  <CountUpNumber
                    value={item.value}
                    duration={1250}
                    className="leading-none"
                  />
                  <span className="text-[var(--accent)] text-xl sm:text-2xl font-bold leading-none mt-1.5 ml-1">
                    {item.suffix}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-7">
            <PillButton to="/about">About NexDevly</PillButton>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] pb-1 border-b border-white/25 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Our services</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatementSection;
