import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  download?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  download,
  className
}: ButtonLinkProps) {
  const styles = {
    primary: "bg-white text-black hover:bg-[#58a6ff]",
    secondary: "border border-white/18 bg-white/[0.04] text-white hover:border-[#58a6ff]/70 hover:bg-[#58a6ff]/10",
    ghost: "text-white/72 hover:text-white"
  };

  return (
    <Link
      href={href}
      download={download}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#58a6ff] focus:ring-offset-2 focus:ring-offset-[#070708]",
        styles[variant],
        className
      )}
    >
      {children}
      <ArrowUpRight aria-hidden className="h-4 w-4" />
    </Link>
  );
}
