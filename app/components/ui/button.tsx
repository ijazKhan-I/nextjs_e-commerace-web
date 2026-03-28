// components/Button.tsx
"use client";

import React from "react";

interface ButtonProps {
  children: React.ReactNode;        // button text or content
  onClick?: () => void;             // click handler
  className?: string;               // custom classes
  disabled?: boolean;               // disable state
  type?: "button" | "submit" | "reset"; // HTML button type
  loading?: boolean;                // loading state
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  loading = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition ${className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;