import { ButtonHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  fullWidth?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-navy-900 text-white hover:bg-navy-800 shadow-lg hover:shadow-xl",
    secondary: "bg-sage-500 text-white hover:bg-sage-600 shadow-md hover:shadow-lg",
    outline: "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
    ghost: "text-navy-900 hover:bg-navy-900/5",
  };

  return (
    <button
      className={twMerge(
        baseStyles,
        variants[variant],
        fullWidth ? "w-full" : "w-auto",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
