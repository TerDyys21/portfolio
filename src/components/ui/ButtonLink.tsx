import type { AnchorHTMLAttributes } from "react";

const styles = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
};

export const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-semibold transition-colors active:translate-y-px";

export const primaryButton = `${buttonBase} ${styles.primary}`;

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof styles;
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <a className={`${buttonBase} ${styles[variant]} ${className}`} {...props} />;
}
