import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiDownload, FiMinus, FiPlus } from "react-icons/fi";
import { CAPABILITIES_ROWS } from "../data/portfolioData";

const CapabilitiesSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="relative pt-10 lg:pt-14 pb-24 lg:pb-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #030614 0%, transparent 18%), radial-gradient(circle at 96% 48%, rgba(3, 174, 249, 0.24), transparent 44%), radial-gradient(circle at 8% 82%, rgba(173, 3, 253, 0.2), transparent 40%), #030614",
      }}
    >
      <div className="editorial-container relative z-10">
        {/* Top (02) SERVICES Eyebrow Hairline Bar */}
        <div className="flex items-center gap-6 mb-12 lg:mb-14">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            <span className="text-[var(--accent)] mr-2">(02)</span>
            SERVICES
          </div>
          <div className="h-[1px] flex-1 bg-white/[0.1]" />
          <div className="hidden sm:block text-xs font-sans font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            FIVE DISCIPLINES — ONE AGENCY
          </div>
        </div>

        {/* 2-Column Editorial Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.65rem,5.4vw,4.9rem)] text-[var(--text-primary)]">
              Everything your brand
              <br />
              needs to{" "}
              <span
                className="font-serif italic font-normal bg-clip-text text-transparent pr-1.5 inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
                }}
              >
                stand out —
              </span>
              <br />
              under one roof.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-[15px] text-[var(--text-muted)] leading-[1.6] max-w-sm">
              Pick one discipline or the full stack. Every NexDevly build is
              senior-led and shaped around growth, not padded hours.
            </p>

            <div className="mt-7 flex flex-col items-start gap-4">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3.5 rounded-full p-1.5 pr-6 border border-white/[0.12] bg-white/[0.025] backdrop-blur-md hover:border-[#03AEF9]/60 transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/[0.1] text-[var(--text-primary)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] flex items-center justify-center transition-colors">
                  <FiDownload className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  Agency Deck &amp; Profile
                </span>
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Explore all services</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 01-05 Expandable Rows with Right Pills + Circular + Toggle */}
        <div className="border-t hairline">
          {CAPABILITIES_ROWS.map((row) => {
            const isOpen = openId === row.id;
            return (
              <div key={row.id} className="border-b hairline">
                <button
                  type="button"
                  onClick={() => toggleRow(row.id)}
                  aria-expanded={isOpen}
                  className="group w-full py-7 sm:py-9 flex items-center justify-between gap-6 text-left transition-colors"
                >
                  <div className="flex items-center gap-6 sm:gap-10 min-w-0">
                    <span
                      className={`font-sans font-semibold text-xs shrink-0 transition-colors ${
                        isOpen
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                      }`}
                    >
                      {row.id}
                    </span>
                    <h3
                      className={`font-display font-bold tracking-[-0.035em] leading-[1.06] text-[clamp(1.85rem,4vw,3.35rem)] truncate transition-colors duration-300 ${
                        isOpen
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-primary)] group-hover:text-[var(--accent)]"
                      }`}
                    >
                      {row.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <div className="hidden md:flex items-center gap-2">
                      {(row.pills || []).map((pill) => (
                        <span
                          key={pill}
                          className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                            isOpen
                              ? "border-[#03AEF9]/40 text-[var(--text-primary)] bg-white/[0.04]"
                              : "border-white/[0.1] text-[var(--text-muted)] bg-white/[0.015] group-hover:border-white/20 group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-white/[0.14] bg-white/[0.02] text-[var(--text-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-4 h-4" />
                      ) : (
                        <FiPlus className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>

                {/* Expandable Discipline Details Drawer */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-11 sm:pl-16 pr-2 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl leading-relaxed">
                        {row.description}
                      </p>

                      <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-sm font-sans font-semibold tracking-[-0.01em] text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors shrink-0"
                      >
                        <span>View discipline</span>
                        <FiArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
