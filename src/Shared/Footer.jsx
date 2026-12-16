import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import PillButton from "../Components/PillButton";
import { PROFILE } from "../data/portfolioData";

const BRAND_LETTERS = Array.from("NexDevly");

const formatDhakaTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
};

const Footer = () => {
  const [dhakaTime, setDhakaTime] = useState(formatDhakaTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setDhakaTime(formatDhakaTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t hairline pt-20 pb-10">
      {/* NexDevly Brand Gradient Ambient Glow */}
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[140px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(3, 174, 249, 0.34), rgba(173, 3, 253, 0.38), rgba(46, 4, 171, 0.44), transparent 72%)",
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Top CTA Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-14 border-b hairline">
          <h2 className="font-serif italic text-5xl sm:text-6xl text-[var(--accent)] leading-none">
            Let&apos;s talk<span className="text-[var(--text-primary)]">.</span>
          </h2>
          <PillButton to="/contact">Start a project</PillButton>
        </div>

        {/* 4-Column Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-14 border-b hairline text-base">
          <div className="space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Sitemap
            </p>
            <ul className="space-y-2.5 text-base sm:text-[17px] text-[#eef4ff]/90">
              <li>
                <Link to="/" className="hover:text-[var(--accent)] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[var(--accent)] transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[var(--accent)] transition">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--accent)] transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent)] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Socials
            </p>
            <ul className="space-y-2.5 text-base sm:text-[17px] text-[#eef4ff]/90">
              <li>
                <a
                  href={PROFILE.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent)] transition"
                >
                  Facebook (@nexdevlyagency)
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent)] transition"
                >
                  Instagram (@nexdevly)
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent)] transition"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[var(--accent)] transition"
                >
                  Email Agency
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Location
            </p>
            <p className="text-base sm:text-[17px] text-[#eef4ff]/90 leading-relaxed">
              {PROFILE.company}
              <br />
              Dhaka, Bangladesh
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-block text-sm sm:text-base font-medium text-[var(--accent)] hover:underline"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Local Time (Dhaka)
            </p>
            <div className="font-sans text-3xl sm:text-4xl font-light tracking-tight text-[var(--text-primary)] tabular-nums">
              {dhakaTime}
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for new builds</span>
            </div>
          </div>
        </div>

        {/* Monumental Wordmark (Per-Letter Hover Zoom) */}
        <div className="py-12 text-center select-none flex flex-col items-center justify-center overflow-visible">
          <div className="flex items-start justify-center">
            <div
              aria-label="NexDevly"
              className="inline-flex items-baseline font-display font-bold tracking-[-0.04em] leading-[1.02] text-[clamp(3.8rem,15vw,12rem)]"
            >
              {BRAND_LETTERS.map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="inline-block origin-bottom bg-clip-text text-transparent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.22] hover:-translate-y-2.5 cursor-default will-change-transform"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #eef4ff 0%, #03AEF9 36%, #2E04AB 70%, #AD03FD 100%)",
                    backgroundSize: "800% 100%",
                    backgroundPosition: `${(idx / (BRAND_LETTERS.length - 1)) * 100}% 50%`,
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
            <span className="inline-block origin-bottom font-sans font-semibold text-[clamp(1.25rem,3.5vw,2.75rem)] text-[var(--accent)] ml-1 mt-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.22] hover:-translate-y-2 cursor-default">
              ®
            </span>
          </div>
          <p className="mt-3 font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
            {PROFILE.tagline}
          </p>
        </div>

        {/* Bottom Copyright + Up Button */}
        <div className="pt-6 border-t hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)] lg:pr-20">
          <p>&copy; 2026 {PROFILE.company}. Design • Develop • Grow.</p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] transition"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-10 h-10 rounded-full border border-white/[0.15] hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center transition"
            >
              <FiArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
