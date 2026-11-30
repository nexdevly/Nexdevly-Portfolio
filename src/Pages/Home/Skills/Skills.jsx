import { useMemo, useState } from "react";
import {
  SiBootstrap,
  SiCss3,
  SiExpress,
  SiFirebase,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiVisualstudiocode,
  SiWix,
} from "react-icons/si";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import { SKILLS } from "../../../data/portfolioData";
import { handleCardSpotlight } from "../../../utils/spotlight";

const SKILL_FILTERS = ["All", "Wix & AI", "Frontend", "Backend & Tools"];

const SKILL_ICON_MAP = {
  "Wix Studio": <SiWix />,
  "Wix Velo": <SiWix />,
  "Wix Classic": <SiWix />,
  "Wix Harmony": <SiWix />,
  "AI Prompt Engineering": <SiOpenai />,
  "React.js": <SiReact />,
  "Next.js": <SiNextdotjs />,
  "Redux Toolkit": <SiRedux />,
  "JavaScript (ES6+)": <SiJavascript />,
  "Tailwind CSS": <SiTailwindcss />,
  "HTML5 & CSS3": (
    <span className="inline-flex gap-1">
      <SiHtml5 />
      <SiCss3 />
    </span>
  ),
  "Bootstrap & jQuery": (
    <span className="inline-flex gap-1">
      <SiBootstrap />
      <SiJquery />
    </span>
  ),
  "Node.js & Express": (
    <span className="inline-flex gap-1">
      <SiNodedotjs />
      <SiExpress />
    </span>
  ),
  MongoDB: <SiMongodb />,
  Firebase: <SiFirebase />,
  "VS Code & Vite": <SiVisualstudiocode />,
};

const Skills = () => {
  const [filter, setFilter] = useState("All");

  const visibleSkills = useMemo(() => {
    if (filter === "All") return SKILLS;
    return SKILLS.filter((skill) => skill.category === filter);
  }, [filter]);

  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          code="05"
          subHeading="Tech"
          animateSubHeading="Matrix"
          heading="Tools, frameworks & ecosystems I build with"
        />

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {SKILL_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition ${
                  active
                    ? "bg-orange text-white border-orange shadow-lg"
                    : "bg-white/[0.03] border-white/10 text-slate-300 hover:border-orange/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              onMouseMove={handleCardSpotlight}
              className="optic-card rounded-2xl p-5 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl sm:text-3xl text-orange group-hover:scale-110 transition-transform">
                  {SKILL_ICON_MAP[skill.name]}
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-slate-300">
                  {skill.badge}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {skill.level} • {skill.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
