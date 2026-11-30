import { FiArrowUpRight, FiLayers } from "react-icons/fi";
import { AGENCY_DELIVERIES, COUNTERS, PROFILE } from "../../data/portfolioData";
import { handleCardSpotlight } from "../../utils/spotlight";

const Reference = () => {
  return (
    <div className="space-y-8 text-left">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {COUNTERS.map((stat) => (
          <div
            key={stat.label}
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-5 text-center"
          >
            <div className="font-display text-3xl font-bold text-white">
              {stat.value}
            </div>
            <div className="mt-1 text-xs font-mono uppercase tracking-wider text-orange">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {AGENCY_DELIVERIES.map((item) => (
          <a
            key={item.name}
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-orange">
                  <FiLayers className="w-4 h-4" />
                  {item.tech}
                </span>
                <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange transition" />
              </div>
              <h4 className="font-display font-bold text-white text-base break-all group-hover:text-orange transition">
                {item.name}
              </h4>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-300">
              <span>{item.metric}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Reference;
