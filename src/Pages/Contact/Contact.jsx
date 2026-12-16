import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";
import FaqAccordion from "../../Components/FaqAccordion";
import CountUpNumber from "../../Components/CountUpNumber";
import PillButton from "../../Components/PillButton";
import { PROFILE } from "../../data/portfolioData";

const INTERESTS = [
  "Wix Studio / Velo",
  "Shopify Store",
  "Squarespace",
  "Any CMS",
  "React / Next.js",
  "AI Automation",
];

const BUDGETS = ["Under $500", "$500 – $1.5k", "$1.5k – $3k", "$3k+", "Custom"];
const TIMELINES = ["ASAP", "1–2 weeks", "1 month", "Flexible"];

const Contact = () => {
  const [selectedInterests, setSelectedInterests] = useState(["Wix Studio / Velo"]);
  const [budget, setBudget] = useState("$500 – $1.5k");
  const [timeline, setTimeline] = useState("1–2 weeks");
  const [form, setForm] = useState({ name: "", email: "", company: "", brief: "" });
  const [agreed, setAgreed] = useState(true);
  const [copiedKey, setCopiedKey] = useState("");
  const [notice, setNotice] = useState("");

  const copyValue = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.brief.trim()) {
      setNotice("Please fill in your name, email, and project brief.");
      return;
    }
    if (!agreed) {
      setNotice("Please confirm the privacy checkbox before sending.");
      return;
    }

    const subject = encodeURIComponent(`New Project Brief — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${
        form.company || "N/A"
      }\nServices: ${selectedInterests.join(", ")}\nBudget: ${budget}\nTimeline: ${timeline}\n\nBrief:\n${
        form.brief
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setNotice("Brief prepared — opening your email client now.");
  };

  return (
    <div>
      <Helmet>
        <title>Contact | {PROFILE.company}</title>
      </Helmet>

      {/* Hero + 4 Top Contact Cards (Smoke Visible, Seamless Fade to #030614) */}
      <section
        className="pt-12 pb-16 lg:pt-16"
        style={{
          background:
            "linear-gradient(to bottom, transparent 78%, #030614 100%)",
        }}
      >
        <div className="editorial-container">
          <span className="eyebrow-tag mb-5">Start a Project</span>
          <h1 className="headline-display text-[clamp(3rem,7vw,6.4rem)] max-w-4xl">
            Let&apos;s build something{" "}
            <span className="serif-italic">unforgettable.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
            Tell NexDevly what you&apos;re launching—Wix Studio, Velo, Shopify,
            Squarespace, Any CMS, or React/Next.js—and our team will reply fast.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => copyValue("email", PROFILE.email)}
              className="rounded-[26px] p-[8px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md hover:border-[#03AEF9]/60 text-left transition-colors"
            >
              <div className="noir-card !rounded-[18px] !outline-none p-5 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between w-full">
                  <FiMail className="w-5 h-5 text-[var(--accent)]" />
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {copiedKey === "email" ? "Copied" : "Copy"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] break-all">
                    {PROFILE.email}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Direct email</p>
                </div>
              </div>
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[26px] p-[8px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md hover:border-[#03AEF9]/60 text-left transition-colors"
            >
              <div className="noir-card !rounded-[18px] !outline-none p-5 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between w-full">
                  <FiMessageCircle className="w-5 h-5 text-[var(--accent)]" />
                  <span className="text-[11px] font-mono text-[var(--accent)] inline-flex items-center gap-1">
                    <span>Open Chat</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    WhatsApp Chat
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Instant agency chat
                  </p>
                </div>
              </div>
            </a>

            <a
              href={PROFILE.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="rounded-[26px] p-[8px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md hover:border-[#03AEF9]/60 text-left transition-colors"
            >
              <div className="noir-card !rounded-[18px] !outline-none p-5 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-sans font-bold text-[var(--accent)]">FB</span>
                  <FiArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    NexDevly on Facebook
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    @nexdevlyagency
                  </p>
                </div>
              </div>
            </a>

            <div className="rounded-[26px] p-[8px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md text-left">
              <div className="noir-card !rounded-[18px] !outline-none p-5 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between w-full">
                  <FiMapPin className="w-5 h-5 text-[var(--accent)]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {PROFILE.location}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Remote worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Brief Form + Agency Studio Sidebar */}
      <section
        className="py-12 lg:py-20 border-t hairline"
        style={{
          background:
            "radial-gradient(circle at 14% 38%, rgba(173, 3, 253, 0.2), transparent 44%), radial-gradient(circle at 86% 68%, rgba(3, 174, 249, 0.18), transparent 44%), #030614",
        }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Interactive Project Brief */}
            <div className="lg:col-span-7">
              <span className="eyebrow-tag mb-4">Project Brief</span>
              <h2 className="headline-display text-[clamp(2.2rem,4.5vw,3.8rem)] mb-8">
                Tell us about your <span className="serif-italic">project.</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
                    I&apos;m interested in
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INTERESTS.map((item) => {
                      const active = selectedInterests.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleInterest(item)}
                          className={`px-4 py-2 rounded-full text-xs border transition ${
                            active
                              ? "btn-theme-primary border-transparent text-white font-semibold"
                              : "bg-white/[0.02] border-white/10 text-[var(--text-muted)] hover:border-[#03AEF9]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
                    Budget
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`px-4 py-2 rounded-full text-xs border transition ${
                          budget === b
                            ? "btn-theme-primary border-transparent text-white font-semibold"
                            : "bg-white/[0.02] border-white/10 text-[var(--text-muted)] hover:border-[#03AEF9]"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
                    Timeline
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={`px-4 py-2 rounded-full text-xs border transition ${
                          timeline === t
                            ? "btn-theme-primary border-transparent text-white font-semibold"
                            : "bg-white/[0.02] border-white/10 text-[var(--text-muted)] hover:border-[#03AEF9]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Your name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  <input
                    type="email"
                    placeholder="Work email *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Company / Brand name (optional)"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />

                <textarea
                  rows="4"
                  placeholder="Tell our team about the website, CMS, or features you want to build *"
                  value={form.brief}
                  onChange={(e) => setForm({ ...form, brief: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />

                <label className="flex items-center gap-3 text-xs text-[var(--text-muted)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="checkbox checkbox-xs border-white/30 checked:bg-[var(--accent)]"
                  />
                  <span>I&apos;m happy to be contacted directly by {PROFILE.company}.</span>
                </label>

                {notice && (
                  <p className="text-xs font-sans font-medium text-[var(--accent)]">{notice}</p>
                )}

                <PillButton type="submit">Send brief</PillButton>
              </form>
            </div>

            {/* Right Agency Studio Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md">
                <div className="noir-card !rounded-[20px] !outline-none p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-[#03AEF9]/60 shrink-0">
                      <img
                        src={PROFILE.heroPortraitUrl}
                        alt={PROFILE.company}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                        {PROFILE.company}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {PROFILE.roleBadge}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    &ldquo;Every brief is reviewed directly by our senior studio
                    team—no auto-responders. We&apos;ll recommend the cleanest
                    platform and path for your goals.&rdquo;
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t hairline">
                    <div>
                      <div className="font-sans text-2xl font-light text-[var(--text-primary)]">
                        <CountUpNumber value="< 24h" duration={1050} />
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                        Response Time
                      </p>
                    </div>
                    <div>
                      <div className="font-sans text-2xl font-light text-[var(--text-primary)]">
                        <CountUpNumber value="100%" duration={1200} />
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                        Custom Craft
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Copy Rows */}
              <div className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md">
                <div className="noir-card !rounded-[20px] !outline-none p-5 divide-y divide-white/[0.08] text-xs">
                  {[
                    { key: "mail", label: "Direct Email", val: PROFILE.email },
                    { key: "fb", label: "Facebook", val: "nexdevlyagency" },
                    { key: "ig", label: "Instagram", val: "@nexdevly" },
                  ].map((row) => (
                    <div
                      key={row.key}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                    >
                      <span className="text-[var(--text-muted)]">{row.label}</span>
                      <span className="text-[var(--text-primary)] font-medium truncate">
                        {row.val}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyValue(row.key, row.val)}
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline shrink-0"
                      >
                        {copiedKey === row.key ? <FiCheck /> : <FiCopy />}
                        <span>{copiedKey === row.key ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dhaka Location Card */}
              <div className="rounded-[28px] p-[9px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md">
                <div className="noir-card !rounded-[20px] !outline-none overflow-hidden">
                  <div className="crimson-grade h-40">
                    <img
                      src="https://i.ibb.co/NSbNTWf/single.jpg"
                      alt="Dhaka Bangladesh"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-sans font-semibold text-base text-[var(--text-primary)]">
                        Dhaka, Bangladesh
                      </h4>
                      <p className="text-xs text-[var(--text-muted)] mt-1">
                        {PROFILE.street}
                      </p>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Dhaka,Bangladesh"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[var(--accent)] inline-flex items-center gap-1 hover:underline shrink-0"
                    >
                      <span>Google Maps</span>
                      <FiArrowUpRight />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
    </div>
  );
};

export default Contact;
