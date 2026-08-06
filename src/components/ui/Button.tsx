import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

export default function Button({
  href,
  children,
  variant = "primary",
  withArrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
}) {
  const variantClass =
    variant === "primary" ? "btn-primary" : variant === "secondary" ? "btn-secondary" : "btn-ghost";

  return (
    <Link href={href} className={`btn ${variantClass} group ${className}`}>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
