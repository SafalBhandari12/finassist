import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "accent" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}) => {
  const baseClasses =
    "font-brutal font-black uppercase cursor-pointer focus:outline-none border-3 border-brutal-black transition-all duration-100 hover:transform hover:translate-x-1 hover:translate-y-1";

  const variantClasses = {
    primary:
      "bg-brutal-primary text-brutal-black shadow-brutal hover:shadow-brutal-sm active:transform active:translate-x-2 active:translate-y-2 active:shadow-none",
    secondary:
      "bg-brutal-secondary text-brutal-white shadow-brutal hover:shadow-brutal-sm active:transform active:translate-x-2 active:translate-y-2 active:shadow-none",
    accent:
      "bg-brutal-accent text-brutal-black shadow-brutal hover:shadow-brutal-sm active:transform active:translate-x-2 active:translate-y-2 active:shadow-none",
    danger:
      "bg-brutal-error text-brutal-white shadow-brutal hover:shadow-brutal-sm active:transform active:translate-x-2 active:translate-y-2 active:shadow-none",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed hover:transform-none hover:shadow-brutal bg-brutal-gray-300 text-brutal-gray-600"
    : "";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabledClasses}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
