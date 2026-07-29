/** Hatched stand-in for a product image. */
export function Shot({
  label,
  className = "",
  align = "center",
}: {
  label: string;
  className?: string;
  align?: "center" | "bottom";
}) {
  return (
    <div className={`shot relative overflow-hidden ${className}`}>
      <span
        className={`absolute inset-x-0 text-center font-mono text-[9.5px] tracking-tight text-ink-faint/80 ${
          align === "center" ? "top-1/2 -translate-y-1/2" : "bottom-2.5"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
