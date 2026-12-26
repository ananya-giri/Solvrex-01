"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { useTheme } from "./ThemeProvider";

const StarBorder = dynamic(
  () => import("./StarBorder") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

interface StarBorderButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  color?: string;
  className?: string;
  fullWidth?: boolean;
}

export function StarBorderButton({
  children,
  href,
  onClick,
  type = "button",
  color = "#007cf7",
  className = "",
  fullWidth = false,
}: StarBorderButtonProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const widthClass = fullWidth ? "w-full" : "";

  if (href) {
    return (
      <StarBorder
        as={Link}
        href={href}
        onClick={onClick}
        theme={isLight ? "light" : "dark"}
        color={color}
        trailColor={isLight ? "#60a5fa" : "#93c5fd"}
        duration={3.8}
        thickness={1.4}
        className={`${widthClass} ${className}`.trim()}
      >
        {children}
      </StarBorder>
    );
  }

  return (
    <StarBorder
      as="button"
      type={type}
      onClick={onClick}
      theme={isLight ? "light" : "dark"}
      color={color}
      trailColor={isLight ? "#60a5fa" : "#93c5fd"}
      duration={3.8}
      thickness={1.4}
      className={`${widthClass} ${className}`.trim()}
    >
      {children}
    </StarBorder>
  );
}
