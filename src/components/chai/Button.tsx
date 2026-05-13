import type { ButtonHTMLAttributes } from "react";

type Variant = "outline" | "primary";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ variant = "outline", className = "", ...props }: Props) {
  const base =
    "inline-flex min-h-11 flex-1 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:pointer-events-none disabled:opacity-50";
  const styles: Record<Variant, string> = {
    outline: "border border-zinc-900 bg-white text-zinc-900 hover:bg-zinc-50",
    primary: "border border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800",
  };
  return <button type="button" className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
