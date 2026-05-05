export const Badge = ({ children, variant = "info", className = "" }) => {
  const variants = {
    info: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    danger: "bg-rose-500/10 border-rose-500/20 text-rose-400",
  };

  return (
    <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-1.5 py-0.5 rounded border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
