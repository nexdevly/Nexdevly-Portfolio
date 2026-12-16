import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import CountUpNumber from "../../Components/CountUpNumber";
import PillButton from "../../Components/PillButton";
import {
  AGENCY_DELIVERIES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS_LIST,
} from "../../data/portfolioData";

const Resume = () => {
  return (
    <div>
      <Helmet>
        <title>About NexDevly | Design • Develop • Grow</title>
      </Helmet>

      {/* Editorial Bio Hero (Smoke Visible, Seamless Fade to #030614) */}
      <section
        className="pt-12 pb-20 lg:pt-16"
        style={{
          background:
            "linear-gradient(to bottom, transparent 78%, #030614 100%)",
        }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow-tag mb-5">About NexDevly</span>
              <h1 className="headline-display text-[clamp(2.8rem,6.4vw,5.8rem)]">
                Built on <span className="serif-italic">craft,</span>
                <br />
                speed &amp; clean code.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <PillButton to="/work">
                  Explore Agency Work
                </PillButton>
                <PillButton
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  variant="secondary"
                >
                  Chat on WhatsApp
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="rounded-[32px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md w-full max-w-[390px]">
                <div
                  data-cursor="view"
                  className="relative rounded-[24px] border border-white/[0.08] overflow-hidden h-[430px]"
                >
                  <img
                    src={PROFILE.aboutPortraitUrl}
                    alt={`${PROFILE.company} — ${PROFILE.tagline}`}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 p-6 flex flex-col justify-end"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 50%, rgba(3, 6, 20, 0.94) 100%)",
                    }}
                  >
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                      {PROFILE.company}
                    </span>
                    <p className="font-sans text-xl font-semibold text-[var(--text-primary)]">
                      {PROFILE.tagline}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agency Practice Divisions */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 92% 40%, rgba(3, 174, 249, 0.2), transparent 44%), radial-gradient(circle at 10% 76%, rgba(173, 3, 253, 0.18), transparent 42%), #030614",
        }}
      >
        <div className="editorial-container">
          <span className="eyebrow-tag mb-4">Agency Divisions</span>
          <h2 className="headline-display text-[clamp(2.2rem,4.4vw,3.8rem)] mb-12">
            What our studio <span className="serif-italic">delivers.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md"
              >
                <div className="noir-card !rounded-[20px] !outline-none p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between text-xs font-sans font-semibold text-[var(--accent)] mb-4">
                      <span>{exp.id}</span>
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--accent)] font-medium">
                      {exp.company} • {exp.location}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
                      {exp.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t hairline flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border hairline text-[11px] text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Engineering Standards */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 14% 48%, rgba(46, 4, 171, 0.24), transparent 44%), radial-gradient(circle at 86% 62%, rgba(3, 174, 249, 0.16), transparent 42%), #030614",
        }}
      >
        <div className="editorial-container">
          <span className="eyebrow-tag mb-4">Studio Standards</span>
          <h2 className="headline-display text-[clamp(2.2rem,4.4vw,3.8rem)] mb-12">
            Engineering <span className="serif-italic">principles.</span>
          </h2>

          <div className="border-t hairline">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="py-7 border-b hairline grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <div className="lg:col-span-1 font-sans font-semibold text-xs text-[var(--accent)]">
                  {edu.id}
                </div>
                <div className="lg:col-span-5 font-sans text-xl font-semibold text-[var(--text-primary)]">
                  {edu.degree}
                </div>
                <div className="lg:col-span-3 text-sm text-[#eef4ff]/85">
                  {edu.institution}
                </div>
                <div className="lg:col-span-3 text-sm text-[var(--text-muted)] lg:text-right">
                  {edu.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack + Recent Agency Activity */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 84% 32%, rgba(173, 3, 253, 0.18), transparent 44%), radial-gradient(circle at 16% 74%, rgba(3, 174, 249, 0.18), transparent 44%), #030614",
        }}
      >
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow-tag mb-4">Capabilities</span>
            <h2 className="headline-display text-4xl mb-6">
              Core <span className="serif-italic">stack.</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS_LIST.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-white/[0.025] border hairline text-xs font-medium text-[var(--text-primary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="eyebrow-tag mb-3">Delivery Pulse</span>
                <h2 className="headline-display text-4xl">
                  <CountUpNumber value="120+" duration={1250} /> launches &amp;{" "}
                  <span className="serif-italic">active.</span>
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
              >
                <span>View work</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AGENCY_DELIVERIES.map((item) => (
                <Link
                  key={item.name}
                  to="/contact"
                  className="rounded-[24px] p-[7px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md hover:border-[#03AEF9]/60 transition-colors group"
                >
                  <div className="noir-card !rounded-[17px] !outline-none p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[var(--accent)]">
                        {item.tech} • {item.metric}
                      </p>
                      <p className="font-sans font-semibold text-sm text-[var(--text-primary)] truncate mt-1 group-hover:text-[var(--accent)] transition-colors">
                        {item.name}
                      </p>
                    </div>
                    <FiArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resume;
