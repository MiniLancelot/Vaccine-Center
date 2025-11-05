import React from "react";

type SecondaryCustomButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  variant?: "default" | "light" | "primary";
};

const SecondaryCustomButton = ({
  children,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  variant = "default",
}: SecondaryCustomButtonProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "light":
        return "bg-transparent border-white text-white hover:bg-white hover:text-black hover:border-white";
      case "primary":
        return "bg-transparent border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500";
      default:
        return "bg-black border-gray-500 text-white hover:bg-white hover:text-black hover:border-black";
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-full border-4 font-bold text-lg 
        transition-all duration-300 ease-in-out
        hover:-translate-y-0.5 hover:shadow-lg
        active:translate-y-0 active:shadow-md
        disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none
        min-w-[140px] inline-flex items-center justify-center
        ${getVariantClasses()}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default SecondaryCustomButton;