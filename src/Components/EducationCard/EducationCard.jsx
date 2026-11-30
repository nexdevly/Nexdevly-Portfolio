import { FaGraduationCap } from "react-icons/fa6";
import { EDUCATION } from "../../data/portfolioData";
import { handleCardSpotlight } from "../../utils/spotlight";

const EducationCard = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
      {EDUCATION.map((edu) => (
        <article
          key={edu.id}
          onMouseMove={handleCardSpotlight}
          className="optic-card rounded-2xl p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center">
                <FaGraduationCap className="w-5 h-5" />
              </span>
              <span className="font-mono text-xs text-slate-400">EDU // {edu.id}</span>
            </div>

            <h3 className="font-display text-lg font-bold text-white leading-snug">
              {edu.degree}
            </h3>
            <p className="mt-2 text-sm font-semibold text-orange">
              {edu.institution}
            </p>
            <p className="mt-1 text-xs text-slate-400 break-all">{edu.location}</p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10">
            <p className="text-sm text-slate-300">{edu.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

export default EducationCard;
