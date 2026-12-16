import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMinus, FiPlus } from "react-icons/fi";
import { FAQS } from "../data/portfolioData";

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      aria-label="Frequently asked questions"
      className="relative py-24 lg:py-32 overflow-hidden bg-[#030614]"
      style={{
        background:
          "linear-gradient(to bottom, #030614 0%, transparent 16%, transparent 84%, #030614 100%), radial-gradient(circle at 14% 38%, rgba(173, 3, 253, 0.24), transparent 44%), radial-gradient(circle at 86% 62%, rgba(3, 174, 249, 0.22), transparent 46%), #030614",
      }}
    >
      <div className="editorial-container relative z-10">
        {/* Top (06) FAQ Eyebrow Hairline Bar */}
        <div className="flex items-center gap-6 mb-14 lg:mb-16">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            <span className="text-[var(--accent)] mr-2">(06)</span>
            FAQ
          </div>
          <div className="h-[1px] flex-1 bg-white/[0.1]" />
          <div className="hidden sm:block text-xs font-sans font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
            COMMON QUESTIONS
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.65rem,5vw,4.6rem)] text-[#eef4ff]">
              Good questions,
              <br />
              <span
                className="font-serif italic font-normal bg-clip-text text-transparent pr-2 inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #AD03FD 0%, #2E04AB 38%, #03AEF9 100%)",
                }}
              >
                straight answers.
              </span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[var(--text-muted)] max-w-sm leading-relaxed">
              Clear answers on how NexDevly ships Wix Studio &amp; Velo,
              Shopify, Squarespace, Any CMS, and AI-accelerated custom builds.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-sans font-semibold tracking-[-0.01em] text-[#03AEF9] hover:text-white transition-colors group"
            >
              <span>Have a specific question?</span>
              <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Gradient-Highlighted Accordion Column */}
          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#03AEF9]/[0.48] shadow-[0_18px_45px_-24px_rgba(3,174,249,0.45)]"
                      : "border-white/[0.08] bg-white/[0.015] hover:border-[#03AEF9]/[0.35]"
                  }`}
                  style={
                    isOpen
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(173, 3, 253, 0.2) 0%, rgba(46, 4, 171, 0.22) 52%, rgba(3, 174, 249, 0.2) 100%)",
                          borderColor: "rgba(3, 174, 249, 0.48)",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-sans font-semibold text-xs transition-colors ${
                          isOpen
                            ? "text-[#03AEF9]"
                            : "text-[#03AEF9]/80 group-hover:text-[#03AEF9]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-sans text-lg sm:text-xl font-medium transition-colors ${
                          isOpen
                            ? "text-white"
                            : "text-[var(--text-primary)] group-hover:text-[#7cc4ff]"
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "btn-theme-primary border-transparent text-white"
                          : "border-white/[0.15] text-[var(--text-muted)] group-hover:border-[#03AEF9]/60 group-hover:text-[#03AEF9]"
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-3.5 h-3.5" />
                      ) : (
                        <FiPlus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pl-12 sm:pl-14 pr-10 text-sm sm:text-base text-[#eef4ff]/75 leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
