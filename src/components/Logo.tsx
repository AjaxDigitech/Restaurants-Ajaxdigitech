export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-2xl font-bold leading-none tracking-[-0.05em] select-none ${className}`.trim()}
    >
      <span className="text-gradient-silver-logo">AJAX</span>{" "}
      <span className="text-white">DIGITECH</span>
    </span>
  );
}
