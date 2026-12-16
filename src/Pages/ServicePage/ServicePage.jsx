import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCheck } from "react-icons/fi";
import PillButton from "../../Components/PillButton";
import CountUpNumber from "../../Components/CountUpNumber";
import FaqAccordion from "../../Components/FaqAccordion";
import {
  COUNTERS,
  ENGAGEMENT_TIERS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES_GRID,
} from "../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const METHODS = [
  { name: "Wix Studio & Velo", detail: "Fluid Grid • Custom JS • CMS • .jsw APIs" },
  { name: "Shopify & Liquid", detail: "Custom Sections • Metafields • Conversion UX" },
  { name: "Squarespace Fluid", detail: "Editorial CSS • Custom JS • Brand Stores" },
  { name: "Any CMS & Headless", detail: "WordPress • Webflow • Sanity • Scalable Schemas" },
  { name: "AI + React / Next.js", detail: "Prompt Engineering • Redux Toolkit • Tailwind" },
];

const ServicePage = () => {
  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const scrollDistance = track.scrollWidth - window.innerWidth + 160;
      if (scrollDistance <= 0) return;

      gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: pinSectionRef.current,
          pin: true,
          scrub: 0.8,
          end: () => `+=${scrollDistance}`,
        },
      });
    }, pinSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <Helmet>
        <title>Services | {PROFILE.company}</title>
      </Helmet>

      {/* Hero (Smoke Visible, Seamless Fade to #030614) */}
      <section
        className="pt-12 pb-20 lg:pt-16 lg:pb-28"
        style={{
          background:
            "linear-gradient(to bottom, transparent 78%, #030614 100%)",
        }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow-tag mb-5">NexDevly Services</span>
              <h1 className="headline-display text-[clamp(3rem,6.8vw,6.4rem)]">
                Find the right <span className="serif-italic">architecture</span>{" "}
                for your brand.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
                From Wix Studio, Classic, Harmony &amp; Velo to Shopify storefronts,
                Squarespace custom sites, Any CMS, and AI-powered React/Next.js builds.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <PillButton to="/contact">Start a project</PillButton>
                <PillButton to="/work" variant="secondary">
                  See agency work
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px]">
                <div
                  data-cursor="view"
                  className="rounded-t-[190px] rounded-b-[28px] border border-white/[0.12] overflow-hidden h-[400px] sm:h-[440px]"
                >
                  <img
                    src={PROFILE.aboutPortraitUrl}
                    alt={`${PROFILE.company} — ${PROFILE.tagline}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="rounded-[24px] p-[7px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md -rotate-3 absolute -bottom-4 -left-4">
                  <div className="noir-card !rounded-[17px] !outline-none px-5 py-3.5">
                    <div className="font-sans font-bold text-3xl text-[var(--text-primary)] leading-none">
                      <CountUpNumber value="6" duration={1000} />
                      <span className="text-[var(--accent)] text-lg align-top">+</span>
                    </div>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      CMS Ecosystems
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Counters */}
          <div className="mt-20 pt-10 border-t hairline grid grid-cols-2 lg:grid-cols-4 gap-8">
            {COUNTERS.map((c) => (
              <div key={c.label}>
                <div className="font-sans font-light text-4xl sm:text-5xl text-[var(--text-primary)]">
                  <CountUpNumber value={c.value} duration={1200} />
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Card Services Grid */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 92% 38%, rgba(3, 174, 249, 0.22), transparent 44%), radial-gradient(circle at 8% 78%, rgba(173, 3, 253, 0.18), transparent 42%), #030614",
        }}
      >
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow-tag mb-4">Core Services</span>
              <h2 className="headline-display text-[clamp(2.5rem,5vw,4.5rem)]">
                Everything a brand <span className="serif-italic">stands on.</span>
              </h2>
            </div>
            <p className="text-sm text-[var(--text-muted)] max-w-sm">
              Wix, Shopify, Squarespace, Any CMS &amp; custom React engineering built
              with agency precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_GRID.map((srv) => (
              <div
                key={srv.id}
                className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md hover:border-[#03AEF9]/60 transition-colors"
              >
                <div className="noir-card !rounded-[20px] !outline-none p-8 flex flex-col justify-between h-full">
                  <div>
                    <span className="font-sans font-semibold text-xs text-[var(--accent)]">
                      {srv.id}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {srv.title}
                    </h3>
                    <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      {srv.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t hairline flex flex-wrap gap-2">
                    {srv.deliverables.map((d) => (
                      <span
                        key={d}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border hairline text-[11px] text-[#eef4ff]/85"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Pinned Process Row */}
      <section
        ref={pinSectionRef}
        className="py-20 lg:py-28 overflow-hidden border-y hairline"
        style={{
          background:
            "radial-gradient(circle at 84% 32%, rgba(3, 174, 249, 0.16), transparent 44%), radial-gradient(circle at 14% 72%, rgba(173, 3, 253, 0.14), transparent 44%), #030614",
        }}
      >
        <div className="editorial-container mb-10">
          <span className="eyebrow-tag mb-4">Delivery Pipeline</span>
          <h2 className="headline-display text-[clamp(2.4rem,4.8vw,4.2rem)]">
            From first workshop to <span className="serif-italic">a clear launch.</span>
          </h2>
        </div>

        <div
          ref={trackRef}
          className="editorial-container lg:max-w-none flex flex-col lg:flex-row gap-6 lg:w-max"
        >
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md lg:w-[360px] shrink-0"
            >
              <div className="noir-card !rounded-[20px] !outline-none p-8 flex flex-col justify-between min-h-[240px] h-full">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-sans font-semibold text-xs text-[var(--accent)]">
                      STEP {step.step}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.summary}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-full bg-white/10 relative overflow-hidden rounded-full">
                  <div
                    className="h-full w-1/3"
                    style={{
                      background:
                        "linear-gradient(90deg, #AD03FD 0%, #2E04AB 50%, #03AEF9 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Proof, Not Promises (2x2) */}
      <section
        className="py-[var(--space-section)]"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(46, 4, 171, 0.22), transparent 46%), radial-gradient(circle at 85% 80%, rgba(3, 174, 249, 0.14), transparent 40%), #030614",
        }}
      >
        <div className="editorial-container">
          <div className="flex items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow-tag mb-4">Proof, not promises</span>
              <h2 className="headline-display text-[clamp(2.4rem,4.6vw,4.2rem)]">
                Recent <span className="serif-italic">builds.</span>
              </h2>
            </div>
            <PillButton to="/work" variant="secondary">
              Full archive
            </PillButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.slice(0, 4).map((p) => (
              <div
                key={p.id}
                data-cursor="view"
                className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md group"
              >
                <div className="noir-card !rounded-[20px] !outline-none overflow-hidden">
                  <div className="crimson-grade h-64">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="noir-zoom-img w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                        {p.category}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1">
                        {p.title}
                      </h3>
                    </div>
                    <span className="font-sans font-semibold text-xs text-[var(--text-muted)]">
                      {p.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methods I Trust (1px Hairline Rows matching Reference) */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 12% 52%, rgba(3, 174, 249, 0.2), transparent 42%), radial-gradient(circle at 90% 48%, rgba(173, 3, 253, 0.18), transparent 42%), #030614",
        }}
      >
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow-tag mb-4">Methods</span>
            <h2 className="headline-display text-[clamp(2.4rem,4.6vw,4.2rem)]">
              Methods we <span className="serif-italic">trust.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 border-t hairline">
            {METHODS.map((m) => (
              <div
                key={m.name}
                className="py-5 border-b hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-sans font-semibold text-base text-[var(--text-primary)]">
                  {m.name}
                </span>
                <span className="text-xs uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {m.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Engagement Tiers */}
      <section
        className="py-[var(--space-section)] border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 82% 76%, rgba(3, 174, 249, 0.18), transparent 44%), radial-gradient(circle at 18% 24%, rgba(173, 3, 253, 0.16), transparent 42%), #030614",
        }}
      >
        <div className="editorial-container">
          <div className="mb-12">
            <span className="eyebrow-tag mb-4">Collaboration</span>
            <h2 className="headline-display text-[clamp(2.4rem,4.6vw,4.2rem)]">
              Three ways to <span className="serif-italic">get clear.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-[28px] p-[9px] border bg-white/[0.02] backdrop-blur-md ${
                  tier.featured ? "border-[#03AEF9]/60" : "border-white/[0.11]"
                }`}
              >
                <div className="noir-card !rounded-[20px] !outline-none p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {tier.subtitle}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                          tier.featured
                            ? "bg-[var(--accent)] text-white"
                            : "bg-white/[0.05] text-[var(--text-muted)]"
                        }`}
                      >
                        {tier.price}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {tier.name}
                    </h3>
                    <ul className="mt-6 space-y-3 text-sm text-[var(--text-muted)]">
                      {tier.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <FiCheck className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t hairline">
                    <PillButton
                      to="/contact"
                      variant={tier.featured ? "primary" : "secondary"}
                      className="w-full"
                    >
                      Inquire about this
                    </PillButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion />
    </div>
  );
};

export default ServicePage;
