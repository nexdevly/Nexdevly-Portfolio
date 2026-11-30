import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiLayers, FiX } from "react-icons/fi";
import { SERVICES } from "../../data/portfolioData";
import { handleCardSpotlight } from "../../utils/spotlight";

const ServicesCard = () => {
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeService]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiLayers className="w-6 h-6" />
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-400">
                  {service.code} {"//"} {service.id}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white group-hover:text-orange transition-colors">
                {service.title}
              </h3>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {service.short}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10">
              <button
                type="button"
                onClick={() => setActiveService(service)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-orange text-slate-200 hover:text-white border border-white/10 hover:border-orange text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
              >
                <span>Inspect Spec</span>
                <FiArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Spec Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeService.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0B101D] border border-orange/40 p-7 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service specification"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/10 text-slate-300 flex items-center justify-center"
            >
              <FiX />
            </button>

            <span className="font-mono text-xs text-orange uppercase tracking-widest">
              {activeService.code} {"//"} SERVICE SPECIFICATION
            </span>
            <h3 className="font-display text-2xl font-bold text-white mt-2">
              {activeService.title}
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {activeService.short}
            </p>

            <div className="mt-6 space-y-3">
              <p className="font-mono text-xs uppercase text-slate-400">
                Key Deliverables
              </p>
              {activeService.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <FiCheckCircle className="w-4 h-4 text-orange shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeService.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-orange/15 border border-orange/30 text-xs font-mono text-orange"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2 rounded-full border border-white/15 text-sm text-slate-300 hover:text-white"
              >
                Close
              </button>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-full bg-orange text-white text-sm font-semibold hover:brightness-110 transition"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServicesCard;
