import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa6";
import { FiChevronDown, FiX } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const SERVICES_DROPDOWN = [
  { label: "Wix Studio & Velo", to: "/services" },
  { label: "Shopify Storefronts", to: "/services" },
  { label: "Squarespace Design", to: "/services" },
  { label: "Any CMS & React/Next.js", to: "/services" },
];

const PAGES_DROPDOWN = [
  { label: "Selected Work", to: "/work" },
  { label: "About & Resume", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const ACTIVE_PILL_CLASS =
  "text-white font-semibold border border-[#03AEF9]/[0.55]";
const ACTIVE_PILL_STYLE = {
  background:
    "linear-gradient(135deg, rgba(173, 3, 253, 0.36) 0%, rgba(46, 4, 171, 0.56) 52%, rgba(3, 174, 249, 0.34) 100%)",
  borderColor: "rgba(3, 174, 249, 0.55)",
};
const INACTIVE_PILL_CLASS =
  "text-[#eef4ff]/75 hover:text-white hover:bg-white/[0.05] border border-transparent";

const OVERLAY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 pt-3.5 pb-3 pointer-events-none transition-colors duration-300 ${
          scrolled
            ? "bg-gradient-to-b from-[#030614]/90 via-[#030E52]/50 to-transparent"
            : ""
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-4">
          {/* Left NexDevly Agency Brand Lockup */}
          <Link
            to="/"
            onClick={() => setOverlayOpen(false)}
            className="pointer-events-auto inline-flex items-center shrink-0 group"
          >
            <img
              src="/images/nexdevly-logo.png"
              alt="NexDevly — Design • Develop • Grow"
              className="h-12 sm:h-14 xl:h-[68px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
            />
          </Link>

          {/* Translucent Frosted-Glass Pill (Smoke Shows Through) */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setOpenMenu("")}
            className="pointer-events-auto hidden lg:flex items-center gap-2 rounded-full p-1.5 border border-white/[0.11]"
            style={{
              background: "rgba(255, 255, 255, 0.025)",
              backdropFilter: "blur(12px) saturate(140%)",
              WebkitBackdropFilter: "blur(12px) saturate(140%)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.28)",
            }}
          >
            <NavLink
              to="/"
              style={({ isActive }) => (isActive ? ACTIVE_PILL_STYLE : undefined)}
              className={({ isActive }) =>
                `px-6 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-300 ${
                  isActive ? ACTIVE_PILL_CLASS : `font-medium ${INACTIVE_PILL_CLASS}`
                }`
              }
            >
              Home
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
            >
              <NavLink
                to="/services"
                style={({ isActive }) => (isActive ? ACTIVE_PILL_STYLE : undefined)}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-300 ${
                    isActive ? ACTIVE_PILL_CLASS : `font-medium ${INACTIVE_PILL_CLASS}`
                  }`
                }
              >
                <span>Services</span>
                <FiChevronDown className="w-3.5 h-3.5 opacity-70" />
              </NavLink>

              {openMenu === "services" && (
                <div className="absolute left-0 top-full pt-2 w-56">
                  <div className="rounded-2xl bg-[#030E52]/95 backdrop-blur-xl border border-white/[0.12] p-2 shadow-2xl">
                    {SERVICES_DROPDOWN.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setOpenMenu("")}
                        className="block px-3.5 py-2 rounded-xl text-xs text-[#eef4ff]/80 hover:text-white hover:bg-[#03AEF9]/20 transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/work"
              style={({ isActive }) => (isActive ? ACTIVE_PILL_STYLE : undefined)}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-300 ${
                  isActive ? ACTIVE_PILL_CLASS : `font-medium ${INACTIVE_PILL_CLASS}`
                }`
              }
            >
              Work
            </NavLink>

            <NavLink
              to="/about"
              style={({ isActive }) => (isActive ? ACTIVE_PILL_STYLE : undefined)}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-300 ${
                  isActive ? ACTIVE_PILL_CLASS : `font-medium ${INACTIVE_PILL_CLASS}`
                }`
              }
            >
              About
            </NavLink>

            {/* Pages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("pages")}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === "pages" ? "" : "pages"))
                }
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 ${INACTIVE_PILL_CLASS}`}
              >
                <span>Pages</span>
                <FiChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openMenu === "pages" && (
                <div className="absolute left-0 top-full pt-2 w-48">
                  <div className="rounded-2xl bg-[#030E52]/95 backdrop-blur-xl border border-white/[0.12] p-2 shadow-2xl">
                    {PAGES_DROPDOWN.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setOpenMenu("")}
                        className="block px-3.5 py-2 rounded-xl text-xs text-[#eef4ff]/80 hover:text-white hover:bg-[#03AEF9]/20 transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              style={({ isActive }) => (isActive ? ACTIVE_PILL_STYLE : undefined)}
              className={({ isActive }) =>
                `px-6 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-all duration-300 ${
                  isActive ? ACTIVE_PILL_CLASS : `font-medium ${INACTIVE_PILL_CLASS}`
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Circular Social Icons + Reference "Menu =" Pill */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <div className="hidden xl:flex items-center gap-2">
              <a
                href={PROFILE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] backdrop-blur-md hover:border-[var(--accent)] text-[var(--text-primary)]/[0.85] hover:text-white flex items-center justify-center transition"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] backdrop-blur-md hover:border-[var(--accent)] text-[var(--text-primary)]/[0.85] hover:text-white flex items-center justify-center transition"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] backdrop-blur-md hover:border-[var(--accent)] text-[var(--text-primary)]/[0.85] hover:text-white flex items-center justify-center transition"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] backdrop-blur-md hover:border-[var(--accent)] text-[var(--text-primary)]/[0.85] hover:text-white flex items-center justify-center transition"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-label="Open full-screen menu"
              className="btn-theme-primary group inline-flex items-center gap-3 rounded-full py-[5px] pl-5 pr-[5px] text-[13.5px] font-semibold text-white transition-all duration-300"
            >
              <span>Menu</span>
              <span className="w-8 h-8 rounded-full bg-black/25 flex flex-col items-center justify-center gap-1 transition-transform duration-300 group-hover:scale-95">
                <span className="w-3.5 h-[1.5px] bg-white rounded-full" />
                <span className="w-3.5 h-[1.5px] bg-white rounded-full" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Menu (Desktop + Mobile) */}
      {overlayOpen && (
        <div className="fixed inset-0 z-[75] bg-[#030614]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10">
          <div className="editorial-container flex items-center justify-between">
            <img
              src="/images/nexdevly-logo.png"
              alt="NexDevly — Design • Develop • Grow"
              className="h-12 sm:h-16 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setOverlayOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full border border-white/[0.15] hover:border-[#03AEF9] text-[#eef4ff] flex items-center justify-center transition"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          <nav className="editorial-container flex flex-col gap-2 max-w-4xl">
            {OVERLAY_LINKS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOverlayOpen(false)}
                className={({ isActive }) =>
                  `py-3 sm:py-4 border-b hairline flex items-baseline justify-between font-sans text-4xl sm:text-6xl font-semibold tracking-tight transition ${
                    isActive
                      ? "text-[#03AEF9]"
                      : "text-[#eef4ff] hover:text-[#03AEF9]"
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#eef4ff]/50">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="editorial-container flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs uppercase tracking-[0.12em] text-[#eef4ff]/60">
            <p>
              {PROFILE.email} • {PROFILE.location}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/[0.15] text-[#eef4ff] hover:border-[#03AEF9]"
              >
                Facebook
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/[0.15] text-[#eef4ff] hover:border-[#03AEF9]"
              >
                Instagram
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/[0.15] text-[#eef4ff] hover:border-[#03AEF9]"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/[0.15] text-[#eef4ff] hover:border-[#03AEF9]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
