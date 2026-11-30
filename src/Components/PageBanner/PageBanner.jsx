import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

const PageBanner = ({ page, bannerTitle, subtitle }) => {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-14 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 mb-4">
            <Link to="/" className="hover:text-orange transition">
              Home
            </Link>
            <FiChevronRight className="text-slate-500" />
            <span className="text-orange">{page}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            {bannerTitle}
          </h1>
          {subtitle && (
            <p className="mt-3 text-slate-400 text-base sm:text-lg">{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
