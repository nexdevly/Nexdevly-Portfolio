import { useState } from "react";
import { FiCheck, FiCopy, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import SectionTitle from "../SectionTitle/SectionTitle";
import { PROFILE } from "../../data/portfolioData";
import { handleCardSpotlight } from "../../utils/spotlight";

const ContactInfo = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState("");

  const copyText = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("Please fill in your name, email, and project message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email client with your message pre-filled!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          code="06"
          subHeading="Direct"
          animateSubHeading="Contact"
          heading="Let's build your next Wix Studio, Velo or React project"
        />

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <button
            type="button"
            onClick={() => copyText("phone", PROFILE.phone)}
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-6 text-left flex items-start justify-between gap-3"
          >
            <div>
              <span className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center mb-4">
                <FiPhone className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-lg text-white">Phone</h3>
              <p className="mt-1 text-sm text-slate-300">{PROFILE.phone}</p>
            </div>
            {copied === "phone" ? (
              <FiCheck className="text-emerald-400 mt-1" />
            ) : (
              <FiCopy className="text-slate-400 mt-1" />
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText("email", PROFILE.email)}
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-6 text-left flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <span className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center mb-4">
                <FiMail className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-lg text-white">Email</h3>
              <p className="mt-1 text-sm text-slate-300 truncate">{PROFILE.email}</p>
            </div>
            {copied === "email" ? (
              <FiCheck className="text-emerald-400 mt-1 shrink-0" />
            ) : (
              <FiCopy className="text-slate-400 mt-1 shrink-0" />
            )}
          </button>

          <div
            onMouseMove={handleCardSpotlight}
            className="optic-card rounded-2xl p-6 text-left"
          >
            <span className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center mb-4">
              <FiMapPin className="w-5 h-5" />
            </span>
            <h3 className="font-display font-bold text-lg text-white">Location</h3>
            <p className="mt-1 text-sm text-slate-300">
              {PROFILE.street} • {PROFILE.location}
            </p>
          </div>
        </div>

        {/* Map + Interactive Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            onMouseMove={handleCardSpotlight}
            className="lg:col-span-5 optic-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[340px] relative overflow-hidden"
          >
            <iframe
              title="Gazipur, Dhaka, Bangladesh Map"
              src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=Gazipur,Dhaka,Bangladesh&ie=UTF8&t=&z=12&iwloc=B&output=embed"
              className="absolute inset-0 z-0 w-full h-full opacity-25 grayscale contrast-125 pointer-events-none"
            />
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#06070B]/95 via-[#06070B]/80 to-[#06070B]/70 pointer-events-none" />
            <div className="relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-orange">
                GEO // DHAKA, BANGLADESH
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-2">
                {PROFILE.company} &amp; Freelance Collaborations
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Ask me about Wix Studio, Wix Velo custom logic, Wix Harmony,
                AI-powered web workflows, or custom React/Next.js front-ends.
              </p>
            </div>

            <div className="relative z-10 mt-8 p-4 rounded-2xl bg-[#06070B]/85 backdrop-blur-md border border-white/10 space-y-1.5 text-xs font-mono text-slate-300">
              <div>LAT/LNG: 23.9999° N, 90.4203° E</div>
              <div>ADDRESS: {PROFILE.location}</div>
              <div className="text-orange">STATUS: OPEN FOR COLLABORATION</div>
            </div>
          </div>

          <div
            onMouseMove={handleCardSpotlight}
            className="lg:col-span-7 optic-card rounded-3xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block font-mono text-xs uppercase text-slate-400 mb-2">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Md. Rakibul Hasan"
                    className="w-full px-4 py-3 rounded-xl bg-[#070A12] border border-white/15 focus:border-orange focus:outline-none text-sm text-white placeholder:text-slate-500"
                  />
                </label>

                <label className="block">
                  <span className="block font-mono text-xs uppercase text-slate-400 mb-2">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#070A12] border border-white/15 focus:border-orange focus:outline-none text-sm text-white placeholder:text-slate-500"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block font-mono text-xs uppercase text-slate-400 mb-2">
                  Project Brief / Message
                </span>
                <textarea
                  rows="4"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about your Wix Studio / Velo / AI or React project..."
                  className="w-full px-4 py-3 rounded-xl bg-[#070A12] border border-white/15 focus:border-orange focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </label>

              {status && (
                <p className="text-xs font-mono text-orange">{status}</p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange text-white font-semibold text-sm hover:brightness-110 transition shadow-lg"
              >
                <FiSend className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
