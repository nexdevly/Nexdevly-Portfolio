const SectionTitle = ({ subHeading, animateSubHeading, heading, code = "SEC" }) => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12 px-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-orange" />
        <span className="font-mono text-xs tracking-[0.22em] uppercase text-slate-300">
          {code} {"//"} {subHeading}{" "}
          <span className="text-orange font-semibold">{animateSubHeading}</span>
        </span>
      </div>
      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-white">
        {heading}
      </h2>
    </div>
  );
};

export default SectionTitle;
