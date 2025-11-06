/* eslint-disable @typescript-eslint/no-explicit-any */
import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { IoClose } from "react-icons/io5";

interface TanStackFormInputProps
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
  showClear?: boolean;
}

const TanStackFormInput = forwardRef<HTMLInputElement, TanStackFormInputProps>(
  (
    {
      field,
      label,
      className,
      containerClassName,
      errorClassName,
      showClear = false,
      ...props
    },
    ref
  ) => {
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
            className={cn(
              "w-full px-4 py-3",
              "bg-white border border-gray-300",
              "rounded-lg",
              "transition-all duration-200 ease-in-out",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
              showClear && hasValue && "pr-12",
              errorMessage && "border-red-500 focus:ring-red-500 focus:border-red-500",
              className
            )}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            {...props}
          />
          {showClear && hasValue && (
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={handleClear}
            >
              <IoClose size={20} />
            </button>
          )}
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

TanStackFormInput.displayName = "TanStackFormInput";

export default TanStackFormInput;