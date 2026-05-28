type LineButtonProps = {
  href?: string;
  variant?: "line" | "primary" | "outline" | "light";
  size?: "md" | "lg";
  className?: string;
  children?: React.ReactNode;
};

const LINE_URL = "https://line.me/R/ti/p/@placeholder";

export function LineButton({
  href = LINE_URL,
  variant = "line",
  size = "md",
  className = "",
  children = "LINEで予約する",
}: LineButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-sm font-medium transition-all duration-300";

  const variants = {
    line: "bg-line-green text-white shadow-soft hover:bg-line-dark hover:shadow-card active:scale-[0.98]",
    primary:
      "bg-ink text-white shadow-soft hover:bg-ink-soft hover:shadow-card active:scale-[0.98]",
    outline:
      "border border-ink/15 bg-white/80 text-ink backdrop-blur-sm hover:border-accent hover:bg-white",
    light:
      "bg-white text-ink shadow-card hover:shadow-float active:scale-[0.98]",
  };

  const sizes = {
    md: "px-8 py-3.5 text-sm tracking-wide",
    lg: "min-h-[52px] w-full px-10 py-4 text-[15px] tracking-wide sm:min-w-[280px] sm:w-auto",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {variant === "line" && <LineIcon />}
      {children}
    </a>
  );
}

function LineIcon() {
  return (
    <svg
      className="h-[18px] w-[18px] shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}
