import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const PillButton = ({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  icon,
  iconPosition = "right",
  className = "",
  target,
}) => {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const isPrimary = variant === "primary";

  const baseStyles =
    "group inline-flex items-center justify-center gap-3.5 rounded-full py-[7px] pl-6 pr-[7px] text-[14px] font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,transform,box-shadow,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none";

  const secondaryPad =
    !isPrimary && iconPosition === "left" ? "!pl-[7px] !pr-6" : "";

  const variantStyles = isPrimary
    ? "btn-theme-primary text-white"
    : "text-[var(--text-primary)] border border-white/[0.16] hover:border-[var(--accent)]";

  const inlineStyle = isPrimary
    ? undefined
    : {
        background: "var(--btn-glass-bg)",
        backdropFilter: "blur(10px) saturate(130%)",
        WebkitBackdropFilter: "blur(10px) saturate(130%)",
      };

  const circleStyles = isPrimary
    ? "bg-white text-[var(--accent)]"
    : "bg-white/[0.06] text-[var(--text-primary)] group-hover:bg-[var(--accent)] group-hover:text-white";

  const iconBadge = (
    <span
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0 ${circleStyles}`}
    >
      {icon || <FiArrowUpRight className="w-4 h-4" />}
    </span>
  );

  const content =
    iconPosition === "left" ? (
      <>
        {iconBadge}
        <span>{children}</span>
      </>
    ) : (
      <>
        <span>{children}</span>
        {iconBadge}
      </>
    );

  const sharedProps = {
    ref: btnRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: inlineStyle,
    className: `${baseStyles} ${secondaryPad} ${variantStyles} ${className}`,
  };

  if (to) {
    return (
      <Link to={to} {...sharedProps}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        {...sharedProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} {...sharedProps}>
      {content}
    </button>
  );
};

export default PillButton;
