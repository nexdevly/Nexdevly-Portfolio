import { PROJECTS } from "../data/portfolioData";

const FannedShowcase = ({
  title = "Crafted across platforms.",
  label = "Stack & Builds",
}) => {
  const cards = PROJECTS.slice(0, 7);
  const mid = (cards.length - 1) / 2;

  return (
    <section
      className="py-[var(--space-section)] overflow-hidden border-t hairline"
      style={{
        background:
          "radial-gradient(circle at 50% 24%, rgba(173, 3, 253, 0.2), transparent 46%), radial-gradient(circle at 82% 72%, rgba(3, 174, 249, 0.16), transparent 42%), #030614",
      }}
    >
      <div className="editorial-container text-center">
        <span className="eyebrow-tag mb-4">{label}</span>
        <h2 className="headline-display text-[clamp(2.5rem,5vw,4.5rem)] max-w-2xl mx-auto">
          {title}
        </h2>

        {/* Fanned / Curved Card Arc */}
        <div className="mt-14 flex items-center justify-center gap-2 sm:gap-3 lg:gap-0 flex-wrap lg:flex-nowrap py-8">
          {cards.map((item, idx) => {
            const offset = idx - mid;
            const rotate = offset * 5.5;
            const translateY = Math.abs(offset) * 11;
            return (
              <div
                key={item.id}
                data-cursor="view"
                style={{
                  transform: `rotate(${rotate}deg) translateY(${translateY}px)`,
                }}
                className="rounded-[24px] p-[6px] border border-white/[0.11] bg-white/[0.02] backdrop-blur-md w-36 h-48 sm:w-44 sm:h-56 lg:-mx-3 shrink-0 transition-transform duration-500 hover:!rotate-0 hover:!-translate-y-4 hover:border-[#03AEF9] hover:z-30 cursor-pointer"
              >
                <div className="crimson-grade rounded-[18px] w-full h-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="relative z-10 h-full p-3.5 flex flex-col justify-end text-left">
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {item.category}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)] line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Horizontal Thumbnail Strip (Reference Match) */}
        <div className="mt-10 grid grid-cols-3 sm:grid-cols-7 gap-3 max-w-5xl mx-auto">
          {cards.map((item) => (
            <div
              key={`strip-${item.id}`}
              className="rounded-[18px] p-[5px] border border-white/[0.09] bg-white/[0.02]"
            >
              <div className="crimson-grade rounded-[13px] h-20 sm:h-24 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FannedShowcase;
