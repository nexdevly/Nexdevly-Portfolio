import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight } from "react-icons/fi";
import ProjectModal from "../../../Components/ProjectModal";
import CountUpNumber from "../../../Components/CountUpNumber";
import { PROJECTS } from "../../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const FEATURED = PROJECTS.slice(0, 4);

const ShowcaseProjectCard = ({ project, index, total, onSelect }) => {
  const cardRef = useRef(null);
  const revealRef = useRef(null);
  const ringRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (revealRef.current) {
      revealRef.current.style.clipPath = `circle(175px at ${x}px ${y}px)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${x - 175}px, ${
        y - 175
      }px, 0)`;
    }
  };

  const handleMouseEnter = (e) => {
    setHovered(true);
    handleMouseMove(e);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (revealRef.current) {
      revealRef.current.style.clipPath = "circle(0px at 50% 50%)";
    }
  };

  const metrics = project.metrics || [
    { value: "100%", label: "Custom craft" },
    { value: "4.9★", label: "Client rating" },
  ];

  const headlineTop = project.headlineTop || project.title;
  const headlineItalic = project.headlineItalic || "reimagined.";
  const countLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <article
      ref={cardRef}
      data-cursor="view"
      onClick={() => onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        top: `${84 + index * 14}px`,
        transformOrigin: "center top",
      }}
      className="work-stack-card lg:sticky relative rounded-[26px] sm:rounded-[30px] overflow-hidden border border-white/[0.12] bg-[#060a16] h-[460px] sm:h-[560px] lg:h-[630px] cursor-pointer group select-none shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
    >
      {/* Layer 1: Default Monochrome / Rich Blue-Violet Brand Overlay */}
      <div className="absolute inset-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top scale-[1.01] transition-transform duration-700 ease-out group-hover:scale-[1.035] grayscale contrast-125 brightness-[0.72]"
        />
        {/* Deep NexDevly Cobalt / Royal Blue Overlay Wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(109, 40, 217, 0.56) 0%, rgba(29, 78, 216, 0.72) 48%, rgba(0, 140, 255, 0.36) 80%, rgba(5, 7, 14, 0.88) 100%)",
            mixBlendMode: "screen",
            opacity: 0.58,
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(3, 14, 82, 0.72) 0%, rgba(46, 4, 171, 0.48) 52%, rgba(3, 174, 249, 0.22) 100%)",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      {/* Layer 2: Circular Cursor Spotlight Revealing Full Vivid Original Colors */}
      <div
        ref={revealRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden lg:block transition-[clip-path] duration-300 ease-out"
        style={{
          clipPath: "circle(0px at 50% 50%)",
          transitionProperty: hovered ? "none" : "clip-path",
        }}
      >
        <img
          src={project.image}
          alt=""
          className="w-full h-full object-cover object-top scale-[1.01] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </div>

      {/* Subtle Crisp Spotlight Lens Ring Following Cursor */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none hidden lg:block absolute top-0 left-0 w-[350px] h-[350px] rounded-full border border-white/25 z-20 transition-opacity duration-200 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          boxShadow: "0 0 40px rgba(3, 174, 249, 0.28)",
        }}
      />

      {/* Edge Legibility Scrims (Keep UI sharp over both gradient wash & full-color spotlight) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(3, 6, 20, 0.55) 0%, transparent 26%, transparent 56%, rgba(3, 6, 20, 0.92) 100%)",
        }}
      />

      {/* Card Overlay HUD */}
      <div className="relative z-30 h-full p-6 sm:p-10 flex flex-col justify-between">
        {/* Top Row: Counter + Tech Chips & Gradient Year Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-sans font-semibold text-xs tracking-[0.14em] text-[#eef4ff]/90">
            {countLabel}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {project.stack.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-[#030614]/75 border border-white/[0.14] backdrop-blur-md text-[11px] font-medium text-[#eef4ff]/90"
              >
                {tag}
              </span>
            ))}
            <span className="px-3.5 py-1.5 rounded-full btn-theme-primary text-[11px] font-bold text-white">
              {project.year}
            </span>
          </div>
        </div>

        {/* Bottom Row: Client + Huge Editorial Title (Left) & Dual Metric Boxes (Right) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-[#eef4ff]/80 mb-3">
              <span className="w-5 h-[1px] bg-[#03AEF9]" />
              <span>{project.client}</span>
            </div>

            <h3 className="leading-[0.94] tracking-[-0.04em]">
              <span className="block font-display font-bold text-[clamp(2.2rem,4.3vw,3.9rem)] text-white">
                {headlineTop}{" "}
              </span>
              <span className="block font-serif italic font-normal text-[clamp(2.4rem,4.6vw,4.25rem)] text-[#03AEF9]">
                {headlineItalic}
              </span>
            </h3>
          </div>

          {/* Right Dual Glass Metric Cards */}
          <div className="flex items-center gap-3 shrink-0">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.14] bg-[#030614]/75 backdrop-blur-md px-5 py-3.5 min-w-[120px] sm:min-w-[138px]"
              >
                <div className="font-sans font-bold text-2xl sm:text-[26px] tracking-tight text-white leading-none">
                  <CountUpNumber value={metric.value} duration={1150} />
                </div>
                <p className="mt-1.5 text-[11px] text-[#eef4ff]/65">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

const Portfolio = () => {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".work-stack-card");
      cards.forEach((card, i) => {
        // Gentle flat depth scale & fade as the next sticky card stacks over (no skew)
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.96,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 88%",
              end: "top 20%",
              scrub: 0.65,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalCount = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      aria-label="Selected work"
      className="relative py-24 lg:py-32 bg-[#030614]"
      style={{
        background:
          "radial-gradient(circle at 50% 18%, rgba(46, 4, 171, 0.2), transparent 46%), #030614",
      }}
    >
      <div className="editorial-container">
        {/* Top (04) SELECTED WORK Hairline Bar */}
        <div className="flex items-center gap-6 mb-14 lg:mb-16">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            <span className="text-[var(--accent)] mr-2">(04)</span>
            SELECTED WORK
          </div>
          <div className="h-[1px] flex-1 bg-white/[0.1]" />
          <div className="hidden sm:block text-xs font-sans font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            2022 — 2026
          </div>
        </div>

        {/* 2-Column Editorial Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3rem,6.2vw,5.5rem)] text-[#eef4ff]">
              Work that{" "}
              <span
                className="font-serif italic font-normal bg-clip-text text-transparent pr-2 inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
                }}
              >
                moves
              </span>
              <br />
              people.
              <sup className="font-sans text-sm sm:text-base font-semibold text-[var(--accent)] ml-2 align-super">
                (<CountUpNumber value={totalCount} duration={900} />)
              </sup>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-start lg:pl-8 gap-5">
            <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-[1.6] max-w-sm">
              A few recent builds NexDevly crafted — each engineered to perform,
              not just look sharp. Hover any project to see it in full colour.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-sans font-semibold tracking-[-0.01em] text-[var(--accent)] hover:text-white transition-colors"
            >
              <span>Explore full archive</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Full-Width Sticky Skew Showcase Stack */}
        <div className="space-y-10 sm:space-y-14">
          {FEATURED.map((project, idx) => (
            <ShowcaseProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={FEATURED.length}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Portfolio;
