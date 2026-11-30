import { useState } from "react";
import {
  FiCheck,
  FiCopy,
  FiDownload,
  FiLayers,
  FiMail,
  FiUser,
  FiBriefcase,
} from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import ExperienceCard from "../../../Components/ExperienceCard";
import EducationCard from "../../../Components/EducationCard/EducationCard";
import Reference from "../../../Components/Reference/Reference";
import { PROFILE } from "../../../data/portfolioData";
import { handleCardSpotlight } from "../../../utils/spotlight";

const TABS = [
  { id: 0, label: "Identity & Bio", icon: <FiUser /> },
  { id: 1, label: "Experience", icon: <FiBriefcase /> },
  { id: 2, label: "Education", icon: <FaGraduationCap /> },
  { id: 3, label: "Agency Pulse", icon: <FiLayers /> },
];

const AboutMe = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [copiedField, setCopiedField] = useState("");

  const copyValue = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(""), 1800);
  };

  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          code="01"
          subHeading="Identity"
          animateSubHeading="Dossier"
          heading="The mind & engineering craft behind the Optic Interface"
        />

        {/* Interactive Tab Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-3xl mx-auto gap-3 sm:gap-4 mb-10">
          {TABS.map((tab) => {
            const active = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTab(tab.id)}
                className={`rounded-2xl p-4 sm:p-5 border text-center transition-all flex flex-col items-center justify-center gap-2 ${
                  active
                    ? "bg-orange text-white border-orange shadow-lg"
                    : "bg-white/[0.03] border-white/10 text-slate-300 hover:border-orange/50 hover:text-white"
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span className="font-display font-semibold text-sm">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        {selectedTab === 0 && (
          <div
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-3xl p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-orange">
                    {PROFILE.roleBadge}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
                    I&apos;m {PROFILE.name}
                  </h3>
                </div>

                <p className="text-slate-300 leading-relaxed text-base">
                  {PROFILE.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <p className="font-mono text-[11px] uppercase text-slate-400">
                      Agency &amp; Role
                    </p>
                    <p className="text-sm font-semibold text-white mt-1">
                      Executive @ {PROFILE.company}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <p className="font-mono text-[11px] uppercase text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white mt-1">
                      {PROFILE.location}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyValue("email", PROFILE.email)}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-orange/60 text-left transition flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-400">
                        Email (Click to Copy)
                      </p>
                      <p className="text-sm font-semibold text-white mt-1 truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                    {copiedField === "email" ? (
                      <FiCheck className="text-emerald-400 shrink-0" />
                    ) : (
                      <FiCopy className="text-slate-400 shrink-0" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyValue("phone", PROFILE.phone)}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-orange/60 text-left transition flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase text-slate-400">
                        Phone (Click to Copy)
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        {PROFILE.phone}
                      </p>
                    </div>
                    {copiedField === "phone" ? (
                      <FiCheck className="text-emerald-400 shrink-0" />
                    ) : (
                      <FiCopy className="text-slate-400 shrink-0" />
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange text-white font-semibold text-sm hover:brightness-110 transition"
                  >
                    <FiDownload />
                    <span>Download CV</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] border border-white/15 hover:border-orange text-white font-semibold text-sm transition"
                  >
                    <FiMail className="text-orange" />
                    <span>Direct Email</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#090D16] p-3">
                  <div className="relative rounded-xl overflow-hidden aspect-[4/4.5]">
                    <img
                      src={PROFILE.aboutPortraitUrl}
                      alt={PROFILE.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-orange/20 to-transparent animate-scan-beam pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200 bg-[#06070B]/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
                      <span>@{PROFILE.handle}</span>
                      <span className="text-orange">B.Sc. in CSE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 1 && <ExperienceCard />}
        {selectedTab === 2 && <EducationCard />}
        {selectedTab === 3 && <Reference />}
      </div>
    </section>
  );
};

export default AboutMe;
