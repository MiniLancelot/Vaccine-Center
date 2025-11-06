import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { IoClose } from "react-icons/io5";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { motion } from "motion/react";
import { useAuthModalStore } from "@/store/authModalStore";
import { useRegister } from '@/hooks/auth/useRegister';
import TanStackFormInput from "@/components/Inputs/TanStackFormInput";
import TanStackPasswordInput from "@/components/Inputs/TanStackPasswordInput";

type RegisterFormValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email").min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const Register = () => {
  const { closeRegisterModalAndClear, switchToLogin, registerFormResetKey } =
    useAuthModalStore();
  const { performRegister, isLoading: registerLoading } = useRegister();

  const form = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    } as RegisterFormValues,
    validators: {
      onChange: registerSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("Register attempt:", JSON.stringify(value, null, 2));

      const result = await performRegister({
        username: value.username,
        email: value.email,
        password: value.password,
      });

      if (result.success) {
        closeRegisterModalAndClear();
        // Could switch to login modal here if desired
        // switchToLogin();
      }
    },
  });

  const usernameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    form.reset();
    usernameInputRef.current?.focus();
  }, [registerFormResetKey, form]);

  const [error] = useState(false);

  return (
    <div className="relative w-full mx-auto">
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
        className="relative w-full h-12 sm:h-16 md:h-20 lg:h-[130px] pointer-events-none"
      >
        {!error ? (
          <div className="block absolute left-1/2 w-20 lg:w-32 top-full -translate-x-1/2 -translate-y-2/5 transition-all duration-500">
            <div className="w-full h-20 lg:h-32 bg-linear-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
              <span className="text-2xl lg:text-4xl">🏥</span>
            </div>
          </div>
        ) : (
          <div className="block absolute left-1/2 w-20 lg:w-32 top-full -translate-x-1/2 -translate-y-2/5 transition-all duration-500">
            <div className="w-full h-20 lg:h-32 bg-linear-to-br from-red-500/20 to-red-600/20 rounded-full flex items-center justify-center">
              <span className="text-2xl lg:text-4xl">❌</span>
            </div>
          </div>
        )}
      </motion.div>
      
      <div className="relative z-2 w-full p-4 lg:p-6 -mt-4 sm:-mt-6 md:-mt-8 lg:-mt-16 bg-white rounded-xl">
        <button
          className="w-full h-max mb-1 sm:mb-2 md:mb-3 flex justify-end"
          onClick={closeRegisterModalAndClear}
        >
          <IoClose
            size={18}
            name="close"
            className="cursor-pointer text-gray-700 sm:w-5 sm:h-5 md:w-6 md:h-6 hover:text-gray-900"
          />
        </button>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="w-full"
        >
          <div className="w-full text-center mb-2 sm:mb-4 md:mb-6">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              VaxHub
            </h1>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl lg:text-2xl font-bold mt-1 sm:mt-2 md:mt-3 lg:mt-5">
              Create Account
            </p>
          </div>

          <form
            className="w-full p-0 sm:p-1 md:p-2 lg:p-3"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <form.Field name="username">
              {(field) => (
                <TanStackFormInput
                  field={field}
                  ref={usernameInputRef}
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="username-input"
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Field name="email">
              {(field) => (
                <TanStackFormInput
                  field={field}
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="email-input"
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <TanStackPasswordInput
                  field={field}
                  name="password"
                  placeholder="Password"
                  className="password-input"
                  showToggle={true}
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Field name="confirmPassword">
              {(field) => (
                <TanStackPasswordInput
                  field={field}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className="confirm-password-input"
                  showToggle={true}
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Subscribe
              selector={(state) => state.isValid && !state.isPristine}
            >
              {(canSubmit) => (
                <button
                  className={cn(
                    "w-full text-sm sm:text-base p-2 sm:p-3 mt-2 sm:mt-3",
                    "border-none rounded-md",
                    "transition-all duration-500 ease-in-out",
                    canSubmit && !registerLoading
                      ? "bg-primary text-white cursor-pointer hover:bg-primary/90"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                  disabled={!canSubmit || registerLoading}
                  type="submit"
                >
                  {registerLoading ? "Creating Account..." : "Create Account"}
                </button>
              )}
            </form.Subscribe>
          </form>
          
          <div className="px-0 sm:px-1 md:px-2 lg:px-3 py-2 sm:py-3 text-xs sm:text-sm flex justify-center">
            <span className="text-gray-600">
              Already have an account?{" "}
              <a className="text-primary cursor-pointer hover:text-primary/80" onClick={switchToLogin}>
                Sign in here
              </a>
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;