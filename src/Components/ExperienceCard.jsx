import { FiBriefcase, FiMapPin } from "react-icons/fi";
import { EXPERIENCE } from "../data/portfolioData";
import { handleCardSpotlight } from "../utils/spotlight";

const ExperienceCard = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
      {EXPERIENCE.map((item) => (
        <article
          key={item.id}
          onMouseMove={handleCardSpotlight}
          className="optic-card rounded-2xl p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="w-10 h-10 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center">
                <FiBriefcase className="w-5 h-5" />
              </span>
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                {item.period}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-white leading-snug">
              {item.role}
            </h3>
            <p className="mt-1 text-sm font-semibold text-orange">{item.company}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <FiMapPin className="w-3.5 h-3.5" />
              {item.location}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[11px] font-mono text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};

export default ExperienceCard;
