import { useState } from "react";
import { FiTerminal } from "react-icons/fi";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import { CODING_PIPELINE } from "../../../data/portfolioData";
import { handleCardSpotlight } from "../../../utils/spotlight";

const CodingStruture = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CODING_PIPELINE[activeIndex];

  return (
    <section id="workflow" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          code="03"
          subHeading="AI & Code"
          animateSubHeading="Architecture"
          heading="How I engineer scalable Wix Velo & React systems"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Step Selector */}
          <div className="lg:col-span-6 space-y-3">
            {CODING_PIPELINE.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseMove={handleCardSpotlight}
                  className={`w-full text-left rounded-2xl p-5 border transition-all ${
                    active
                      ? "optic-card border-orange shadow-lg"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                        active
                          ? "bg-orange text-white"
                          : "bg-white/[0.06] text-slate-400"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Code / Blueprint Terminal */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              onMouseMove={handleCardSpotlight}
              className="optic-card rounded-3xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#090D16]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <FiTerminal className="text-orange" />
                  <span>{current.snippetTitle}</span>
                </div>
                <span className="font-mono text-[11px] text-orange">
                  STEP {current.step}
                </span>
              </div>

              <div className="p-6 sm:p-8 bg-[#05070C]/90">
                <pre className="font-mono text-xs sm:text-sm text-slate-200 leading-relaxed overflow-x-auto">
                  <code>{current.snippet}</code>
                </pre>
              </div>

              <div className="px-6 py-4 border-t border-white/10 bg-[#090D16]/70 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>AI-DRIVEN WORKFLOW // VERIFIED</span>
                <span className="text-orange">
                  {activeIndex + 1} / {CODING_PIPELINE.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingStruture;
