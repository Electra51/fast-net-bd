"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { twMerge } from "tailwind-merge"; // Install: npm i tailwind-merge

type ButtonVariant = "solid" | "outline" | "ghost" | "dark" | "location";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "size"> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  href?: string;
  className?: string;
}

// Base styles (no border color here — let variant handle it)
const baseStyles =
  "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 group whitespace-nowrap";

// Variant styles — border color included
const variantStyles: Record<ButtonVariant, string> = {
  solid:
    "bg-primary text-white border-2 border-primary hover:bg-primary-dark shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30",
  outline: "bg-white text-primary border-2 border-primary hover:bg-primary/5",
  ghost:
    "bg-transparent text-primary border-2 border-transparent hover:bg-primary/10",
  dark: "bg-[#0a0a0a] text-white border-2 border-primary/50 hover:border-primary hover:bg-[#1a1a1a]",
  location:
    "bg-white text-gray-900 border border-gray-200 hover:border-primary hover:text-primary",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-8 py-4 text-base gap-2.5",
};

const Button = ({
  children,
  variant = "solid",
  size = "md",
  fullWidth = false,
  icon: IconLeft,
  iconRight: IconRight,
  href,
  className = "",
  ...props
}: ButtonProps) => {
  // ✅ twMerge smartly merges conflicting Tailwind classes
  const combinedClasses = twMerge(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className,
  );

  const content = (
    <>
      {IconLeft && (
        <IconLeft size={size === "sm" ? 14 : size === "lg" ? 20 : 16} />
      )}
      <span>{children}</span>
      {IconRight && (
        <motion.span
          className="inline-flex"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <IconRight size={size === "sm" ? 14 : size === "lg" ? 20 : 16} />
        </motion.span>
      )}
      {!IconLeft && !IconRight && variant !== "location" && (
        <motion.span
          className="inline-flex"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <svg
            width={size === "sm" ? 14 : size === "lg" ? 20 : 16}
            height={size === "sm" ? 14 : size === "lg" ? 20 : 16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </motion.span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        {...(props as any)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={combinedClasses}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...(props as any)}
    >
      {content}
    </motion.button>
  );
};

export default Button;
