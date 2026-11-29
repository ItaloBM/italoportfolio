import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink hover:bg-accent-strong shadow-[0_8px_24px_-12px_rgba(61,220,151,0.55)]",
  secondary:
    "border border-line-strong text-fg hover:border-fg/60 hover:bg-ink-850",
};

export function ButtonLink({ variant = "primary", icon, external, className = "", children, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-[1rem] font-semibold transition-[background-color,border-color,transform] duration-200 ease-out active:translate-y-px ${styles[variant]} ${className}`}
    >
      {icon}
      <span>{children}</span>
      {external && <span className="sr-only">(abre em nova aba)</span>}
    </a>
  );
}
