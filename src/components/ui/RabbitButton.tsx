"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface BaseProps {
  children: React.ReactNode;
  icon: LucideIcon;
  variant?: "primary" | "outline";
  className?: string;
}

export function RabbitButtonLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className = "",
}: BaseProps & { href: string }) {
  const baseClass = variant === "primary" ? "rabbit-btn" : "rabbit-btn-outline";
  return (
    <Link href={href} className={`${baseClass} text-sm ${className}`}>
      <span>{children}</span>
      <Icon className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

export function RabbitButton({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: BaseProps & {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const baseClass = variant === "primary" ? "rabbit-btn" : "rabbit-btn-outline";
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClass} text-sm disabled:opacity-60 ${className}`}
    >
      <span>{children}</span>
      <Icon className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
    </button>
  );
}
