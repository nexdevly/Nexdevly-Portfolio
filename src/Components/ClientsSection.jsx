import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlus } from "react-icons/fi";
import CountUpNumber from "./CountUpNumber";

const CLIENT_LOGOS = [
  {
    name: "Northwind",
    sector: "FINTECH",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="11.5" />
          <path d="M16 7.5L19.5 16L16 24.5L12.5 16L16 7.5Z" />
          <path d="M12.5 16H19.5" />
        </svg>
        <span className="font-sans font-bold text-xl tracking-tight">Northwind</span>
      </div>
    ),
  },
  {
    name: "LUMEN",
    sector: "ENERGY & AI",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="16" cy="16" r="4.5" />
          <path d="M16 5V8.5M16 23.5V27M5 16H8.5M23.5 16H27M8.2 8.2L10.7 10.7M21.3 21.3L23.8 23.8M23.8 8.2L21.3 10.7M10.7 21.3L8.2 23.8" />
        </svg>
        <span className="font-sans font-medium text-sm tracking-[0.34em]">LUMEN</span>
      </div>
    ),
  },
  {
    name: "halcyon.",
    sector: "HOSPITALITY",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M4 13C7 10 11 10 14 13C17 16 21 16 24 13C25.5 11.5 27 11.2 28 11.5" />
          <path d="M4 19.5C7 16.5 11 16.5 14 19.5C17 22.5 21 22.5 24 19.5C25.5 18 27 17.7 28 18" />
        </svg>
        <span className="font-serif italic text-[26px] leading-none">halcyon.</span>
      </div>
    ),
  },
  {
    name: "ORBIT",
    sector: "SAAS PLATFORM",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="16" cy="16" rx="12" ry="5.5" transform="rotate(-24 16 16)" />
          <circle cx="13" cy="16" r="2.2" fill="currentColor" />
          <circle cx="22.5" cy="18.5" r="2.3" fill="#03AEF9" stroke="none" />
        </svg>
        <span className="font-sans font-bold text-base tracking-[0.14em]">ORBIT°</span>
      </div>
    ),
  },
  {
    name: "Mirage",
    sector: "EDITORIAL",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="20.5" cy="10.5" r="2.5" />
          <path d="M5 19.5C9.5 15.5 14 15.5 18.5 19.5C21.5 22 24.5 21.5 27 19.5" />
          <path d="M5 24.5H27" />
        </svg>
        <span className="font-serif text-[25px] leading-none tracking-tight">Mirage</span>
      </div>
    ),
  },
  {
    name: "KOVA",
    sector: "E-COMMERCE",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z" />
          <path d="M12.5 11V21M19.5 11L13.5 16L19.5 21" strokeLinecap="round" />
        </svg>
        <span className="font-sans font-extrabold text-base tracking-[0.16em]">KOVA</span>
      </div>
    ),
  },
  {
    name: "Vertex&Co",
    sector: "CONSULTING",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/80 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none">
          <path d="M16 6.5L7 23.5H25L16 6.5Z" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="16" cy="6.5" r="2.4" fill="#03AEF9" />
          <circle cx="7" cy="23.5" r="2.4" fill="#2E04AB" />
          <circle cx="25" cy="23.5" r="2.4" fill="#AD03FD" />
        </svg>
        <span className="font-sans font-bold text-lg tracking-tight">
          Vertex<span className="text-[#03AEF9]">&amp;</span>Co
        </span>
      </div>
    ),
  },
  {
    name: "SOLACE",
    sector: "WELLNESS",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M20.5 7.5A9.5 9.5 0 1 0 24.5 22A7.5 7.5 0 1 1 20.5 7.5Z" />
          <path d="M23 9.5V13.5M21 11.5H25" />
        </svg>
        <span className="font-sans font-medium text-sm tracking-[0.34em]">SOLACE</span>
      </div>
    ),
  },
  {
    name: "Sonora",
    sector: "AUDIO TECH",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M6 13V19M11 8.5V23.5M16 5.5V26.5M21 10.5V21.5M26 14V18" />
        </svg>
        <span className="font-sans font-bold text-lg tracking-tight">Sonora</span>
      </div>
    ),
  },
  {
    name: "Tempo",
    sector: "PRODUCTIVITY",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="16" cy="16" r="10.5" />
          <path d="M16 10.5V16L20 18.5" />
        </svg>
        <span className="font-serif italic text-[25px] leading-none">Tempo</span>
      </div>
    ),
  },
  {
    name: "Voltaic",
    sector: "VENTURES",
    render: () => (
      <div className="flex items-center gap-3 text-[#eef4ff]/75 group-hover:text-white transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M17.5 5L8.5 17.5H16L14.5 27L23.5 14.5H16L17.5 5Z" />
        </svg>
        <span className="font-sans font-bold text-lg tracking-tight">Voltaic</span>
      </div>
    ),
  },
];

const ClientsSection = () => {
  const ctaCellRef = useRef(null);
  const [orbPos, setOrbPos] = useState({ x: 0, y: 0 });
  const [orbHovered, setOrbHovered] = useState(false);

  const handleCtaMove = (e) => {
    const el = ctaCellRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    setOrbPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      aria-label="Clients and partner brands"
      className="relative py-24 lg:py-32 bg-[#030614] overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 82% 76%, rgba(3, 174, 249, 0.16), transparent 44%), radial-gradient(circle at 18% 24%, rgba(173, 3, 253, 0.14), transparent 42%), #030614",
      }}
    >
      <div className="editorial-container relative z-10">
        {/* Top (05) CLIENTS Hairline Bar */}
        <div className="flex items-center gap-6 mb-14 lg:mb-16">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            <span className="text-[var(--accent)] mr-2">(05)</span>
            CLIENTS
          </div>
          <div className="h-[1px] flex-1 bg-white/[0.1]" />
          <div className="hidden sm:block text-xs font-sans font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            STARTUPS TO GLOBAL BRANDS
          </div>
        </div>

        {/* 2-Column Editorial Header + Dual Metric Chips */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.75rem,5.4vw,4.9rem)] text-[#eef4ff]">
              Trusted by teams
              <br />
              who{" "}
              <span
                className="font-serif italic font-normal bg-clip-text text-transparent pr-2 inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
                }}
              >
                refuse
              </span>{" "}
              to blend in.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
            <div className="rounded-2xl border border-white/[0.1] bg-[#030E52]/65 px-6 py-4 min-w-[140px]">
              <div className="font-sans font-bold text-2xl sm:text-[26px] text-[#eef4ff] leading-none">
                <CountUpNumber value="120+" duration={1250} />
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                Brands shaped
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-[#030E52]/65 px-6 py-4 min-w-[140px]">
              <div className="font-sans font-bold text-2xl sm:text-[26px] text-[#eef4ff] leading-none">
                <CountUpNumber value="4.9/5" duration={1250} />
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                Average rating
              </p>
            </div>
          </div>
        </div>

        {/* 4x3 Rounded Bento Grid (11 Client Marks + Bottom-Right "Your brand next?" CTA) */}
        <div className="rounded-[24px] sm:rounded-[28px] border border-white/[0.09] bg-white/[0.07] overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-[1px]">
          {CLIENT_LOGOS.map((client) => (
            <Link
              key={client.name}
              to="/work"
              className="group relative h-[160px] sm:h-[185px] bg-[#030718] flex items-center justify-center p-6 overflow-hidden transition-colors"
            >
              {/* Subtle radial brand glow on cell hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(3, 174, 249, 0.16), rgba(173, 3, 253, 0.12) 48%, transparent 74%)",
                }}
              />

              {/* Centered Client Mark (lifts gently on hover) */}
              <div className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-2.5">
                {client.render()}
              </div>

              {/* Bottom Sector + CASE STUDY Reveal Bar (appears cleanly on hover) */}
              <div className="absolute inset-x-5 bottom-4 z-10 flex items-center justify-between text-[11px] font-sans font-semibold uppercase tracking-[0.12em] opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                <span className="text-[var(--text-muted)]">{client.sector}</span>
                <span className="inline-flex items-center gap-1 text-[#03AEF9] font-semibold">
                  <span>CASE STUDY</span>
                  <FiArrowRight className="w-3 h-3" />
                </span>
              </div>

              {/* Bottom hairline accent glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, #AD03FD 28%, #03AEF9 72%, transparent 100%)",
                }}
              />
            </Link>
          ))}

          {/* 12th Cell: Interactive "Your brand next?" — SAY HI Orb Appears ONLY on Hover */}
          <Link
            ref={ctaCellRef}
            to="/contact"
            onMouseEnter={(e) => {
              setOrbHovered(true);
              handleCtaMove(e);
            }}
            onMouseLeave={() => setOrbHovered(false)}
            onMouseMove={handleCtaMove}
            className="group relative h-[160px] sm:h-[185px] flex flex-col items-center justify-center p-6 overflow-hidden cursor-pointer"
            style={{
              background:
                "radial-gradient(circle at 38% 36%, rgba(3, 174, 249, 0.25), rgba(173, 3, 253, 0.22) 48%, #030718 85%)",
            }}
          >
            {/* Floating SAY HI Orb — Hidden at rest, follows cursor ONLY when hovering this cell */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${orbPos.x - 38}px, ${
                  orbPos.y - 38
                }px, 0) scale(${orbHovered ? 1 : 0.45})`,
                opacity: orbHovered ? 1 : 0,
              }}
              className="pointer-events-none hidden sm:flex absolute top-0 left-0 w-[76px] h-[76px] rounded-full btn-theme-primary text-white text-[11px] font-sans font-bold tracking-[0.12em] items-center justify-center shadow-[0_0_28px_rgba(3,174,249,0.45)] transition-[opacity,transform] duration-150 ease-out z-20"
            >
              SAY HI
            </span>

            <span className="relative z-10 w-10 h-10 rounded-full btn-theme-primary text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <FiPlus className="w-4 h-4" />
            </span>

            <p className="relative z-10 mt-3 text-sm font-semibold text-[#eef4ff]">
              Your brand{" "}
              <span className="font-serif italic font-normal text-[#7cc4ff]">
                next?
              </span>
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
