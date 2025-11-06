/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { IoClose, IoEye, IoEyeOff } from "react-icons/io5";

interface TanStackPasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  field: {
    state: {
      value: any;
      meta: {
        errors: any[];
      };
    };
    handleChange: (value: any) => void;
  };
  label?: string;
  containerClassName?: string;
  errorClassName?: string;
  showToggle?: boolean;
  showClear?: boolean;
}

const TanStackPasswordInput = forwardRef<
  HTMLInputElement,
  TanStackPasswordInputProps
>(
  (
    {
      field,
      label,
      className,
      containerClassName,
      errorClassName,
      showToggle = false,
      showClear = false,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const errorMessage =
      field.state.meta.errors.length > 0
        ? field.state.meta.errors
            .map((err) =>
              typeof err === "string" ? err : err?.message || String(err)
            )
            .join(", ")
        : undefined;

    const hasValue = field.state.value && String(field.state.value).length > 0;

    const handleClear = () => {
      field.handleChange("");
    };

    return (
      <div className={cn("input mb-6", containerClassName)}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={showToggle && showPassword ? "text" : "password"}
            className={cn(
              "w-full px-4 py-3",
              "bg-white border border-gray-300",
              "rounded-lg",
              "transition-all duration-200 ease-in-out",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              (showToggle || (showClear && hasValue)) && "pr-24",
              errorMessage && "border-red-500 focus:ring-red-500 focus:border-red-500",
              className
            )}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            {...props}
          />

          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center">
            {showClear && hasValue && (
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600 transition-colors pr-2"
                onClick={handleClear}
              >
                <IoClose size={20} />
              </button>
            )}
            {showToggle && (
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <IoEyeOff size={20} /> : <IoEye size={20} />}
              </button>
            )}
          </div>
        </div>
        <span
          className={cn(
            "error text-red-500 text-sm block h-1 mt-1",
            errorClassName
          )}
        >
          {errorMessage}
        </span>
      </div>
    );
  }
);

TanStackPasswordInput.displayName = "TanStackPasswordInput";

export default TanStackPasswordInput;