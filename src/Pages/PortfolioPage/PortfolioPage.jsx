import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import FannedShowcase from "../../Components/FannedShowcase";
import CountUpNumber from "../../Components/CountUpNumber";
import PillButton from "../../Components/PillButton";
import ProjectModal from "../../Components/ProjectModal";
import { PROFILE, PROJECTS } from "../../data/portfolioData";

const FILTERS = [
  "All",
  "Wix & Velo",
  "Shopify & Squarespace",
  "Any CMS & AI",
  "React & Next.js",
];

const PortfolioPage = () => {
  const [filter, setFilter] = useState("All");
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const previewRef = useRef(null);

  const visibleProjects = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const handleMouseMove = (e) => {
    if (!previewRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    previewRef.current.style.transform = `translate3d(${e.clientX + 24}px, ${
      e.clientY - 80
    }px, 0) rotate(-2deg)`;
  };

  return (
    <div onMouseMove={handleMouseMove} onMouseLeave={() => setHoveredRow(null)}>
      <Helmet>
        <title>Work | {PROFILE.company}</title>
      </Helmet>

      {/* Hero (Smoke Visible, Seamless Fade to #030614) */}
      <section
        className="pt-12 pb-10 lg:pt-16"
        style={{
          background:
            "linear-gradient(to bottom, transparent 78%, #030614 100%)",
        }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow-tag mb-5">Selected Archive</span>
              <h1 className="headline-display text-[clamp(3rem,7vw,6.5rem)]">
                Work that <span className="serif-italic">moves</span>
                <br />
                people — and numbers.
              </h1>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-4 border-t lg:border-t-0 pt-6 lg:pt-0 hairline">
              <div>
                <div className="font-sans text-3xl sm:text-4xl font-light text-[var(--text-primary)]">
                  <CountUpNumber value="120+" duration={1250} />
                </div>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Launches
                </p>
              </div>
              <div>
                <div className="font-sans text-3xl sm:text-4xl font-light text-[var(--text-primary)]">
                  <CountUpNumber value="4.9/5" duration={1250} />
                </div>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Rating
                </p>
              </div>
              <div>
                <div className="font-sans text-3xl sm:text-4xl font-light text-[var(--text-primary)]">
                  <CountUpNumber value="6+" duration={1050} />
                </div>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Platforms
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FannedShowcase title="Visual highlights." label="Showcase" />

      {/* Filter Pills + Archive Table Rows */}
      <section
        className="py-12 lg:py-20 border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 14% 38%, rgba(3, 174, 249, 0.16), transparent 44%), radial-gradient(circle at 88% 72%, rgba(46, 4, 171, 0.22), transparent 44%), #030614",
        }}
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-medium border transition ${
                    active
                      ? "btn-theme-primary border-transparent text-white font-semibold"
                      : "bg-white/[0.02] border-white/10 text-[var(--text-muted)] hover:border-[#03AEF9] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 pb-3 text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] border-b hairline">
            <div className="col-span-1">Year</div>
            <div className="col-span-3">Type</div>
            <div className="col-span-5">Project</div>
            <div className="col-span-3 text-right">Discipline</div>
          </div>

          {/* Rows */}
          <div>
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor="view"
                onMouseEnter={() => setHoveredRow(project)}
                onClick={() => setSelectedProject(project)}
                className="w-full text-left py-6 border-b hairline grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center group transition-colors"
              >
                <div className="md:col-span-1 font-sans font-semibold text-xs text-[var(--text-muted)]">
                  {project.year}
                </div>
                <div className="md:col-span-3 text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                  {project.client}
                </div>
                <div className="md:col-span-5 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </div>
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 text-xs text-[var(--text-muted)]">
                  <span>{project.discipline}</span>
                  <FiArrowUpRight className="w-4 h-4 text-[var(--text-primary)] group-hover:text-[var(--accent)] group-hover:rotate-45 transition-transform shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-20 text-center border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 82% 52%, rgba(3, 174, 249, 0.16), transparent 36%), radial-gradient(circle at 18% 58%, rgba(173, 3, 253, 0.14), transparent 40%), #030614",
        }}
      >
        <div className="editorial-container">
          <h2 className="headline-display text-[clamp(2.5rem,6vw,5.25rem)]">
            Your project could be <span className="serif-italic">next.</span>
          </h2>
          <div className="mt-8">
            <PillButton to="/contact">Start a project</PillButton>
          </div>
        </div>
      </section>

      {/* Cursor-Following Dual-Bezel Preview */}
      <div
        ref={previewRef}
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-60 rounded-[22px] p-1.5 border border-[#03AEF9]/60 bg-white/[0.03] backdrop-blur-md shadow-2xl transition-opacity duration-200 ${
          hoveredRow ? "opacity-100" : "opacity-0"
        }`}
      >
        {hoveredRow && (
          <div className="crimson-grade rounded-[16px] h-36 w-full overflow-hidden">
            <img
              src={hoveredRow.image}
              alt={hoveredRow.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default PortfolioPage;
