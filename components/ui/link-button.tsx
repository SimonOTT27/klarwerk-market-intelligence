import Link from "next/link";
import { cn } from "@/lib/utils";

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "sm";
}

const base = "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium text-sm whitespace-nowrap transition-all";

const variants = {
  primary: "bg-gradient-to-r from-[#27695a] to-[#3d9178] text-white hover:opacity-90",
  outline: "border border-[rgba(255,255,255,0.1)] bg-transparent text-[#e4eeea] hover:bg-[rgba(255,255,255,0.05)]",
  ghost:   "text-[#849990] hover:text-[#e4eeea] hover:bg-[rgba(255,255,255,0.04)]",
};

const sizes = {
  default: "h-8 px-3",
  sm: "h-7 px-2.5 text-[0.8rem]",
};

export function LinkButton({ href, children, className, variant = "primary", size = "default" }: LinkButtonProps) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}
