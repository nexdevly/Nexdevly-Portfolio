import { useEffect } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import PillButton from "./PillButton";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-[30px] p-[9px] border border-white/[0.14] bg-white/[0.03] backdrop-blur-xl max-h-[90vh] flex flex-col"
      >
        <div className="noir-card !rounded-[22px] !outline-none overflow-hidden relative overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#030614]/85 border border-white/[0.15] hover:border-[var(--accent)] text-[var(--text-primary)] flex items-center justify-center transition"
          >
            <FiX className="w-4 h-4" />
          </button>

          {project.image && (
            <div className="crimson-grade h-56 sm:h-64 w-full border-b hairline">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          <div className="p-6 sm:p-9 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow-tag">{project.category}</span>
              <span className="px-3 py-1 rounded-full bg-white/[0.04] border hairline text-[11px] font-mono text-[var(--text-muted)]">
                {project.status} • {project.year}
              </span>
            </div>

            <h3 className="headline-display text-3xl sm:text-4xl">
              {project.title}
            </h3>

            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              {project.summary}
            </p>

            <div className="space-y-2.5 pt-2">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Highlights &amp; Stack
              </p>
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]/90"
                >
                  <FiCheck className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border hairline text-xs text-[var(--text-primary)]/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-5 border-t hairline flex flex-wrap items-center justify-end gap-3">
              {project.liveUrl ? (
                <PillButton href={project.liveUrl} target="_blank">
                  Open Live Project
                </PillButton>
              ) : (
                <PillButton to="/contact" onClick={onClose}>
                  Discuss Similar Project
                </PillButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
