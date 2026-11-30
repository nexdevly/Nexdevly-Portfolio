import { FaWhatsapp } from "react-icons/fa6";
import { PROFILE } from "../data/portfolioData";

const WhatsAppButton = () => {
  const message = encodeURIComponent(
    "Hi NexDevly, I'd like to discuss a project."
  );
  const href = `${PROFILE.whatsappUrl}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 inline-flex items-center focus:outline-none"
    >
      {/* Subtle Desktop Hover Pill Label (absolute so idle hitbox stays 56x56) */}
      <span className="pointer-events-none hidden md:inline-flex items-center absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-[#080d1c]/95 border border-white/[0.15] backdrop-blur-md text-xs font-medium text-[#eef4ff] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Circular Sticky WhatsApp Button (#25D366) */}
      <span
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{
          boxShadow: "0 10px 28px rgba(37, 211, 102, 0.42)",
        }}
      >
        <FaWhatsapp className="w-7 h-7" />
      </span>
    </a>
  );
};

export default WhatsAppButton;
