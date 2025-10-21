import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  shadow?: "default" | "lg" | "xl" | "primary" | "accent" | "success";
  padding?: "sm" | "md" | "lg";
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  shadow = "default",
  padding = "md",
}) => {
  const shadowClasses = {
    default: "shadow-brutal",
    lg: "shadow-brutal-lg",
    xl: "shadow-brutal-xl",
    primary: "shadow-brutal-primary",
    accent: "shadow-brutal-accent",
    success: "shadow-brutal-success",
  };

  const paddingClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={`
      bg-brutal-white 
      border-3 
      border-brutal-black 
      ${shadowClasses[shadow]}
      ${paddingClasses[padding]}
      ${className}
    `}
    >
      {children}
    </div>
  );
};

export default Card;
