import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { IoClose } from "react-icons/io5";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { motion } from "motion/react";
import { useAuthModalStore } from "@/store/authModalStore";
import { useLogin } from '@/hooks/auth/useLogin';
import TanStackFormInput from "@/components/Inputs/TanStackFormInput";
import TanStackPasswordInput from "@/components/Inputs/TanStackPasswordInput";

type LoginFormValues = {
  email: string;
  password: string;
};

const loginSchema = z.object({
  email: z.string().email("Invalid email").min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const Login = () => {
  const { closeLoginModalAndClear, switchToRegister, switchToForgotPassword, loginFormResetKey } =
    useAuthModalStore();
  const { performLogin, isLoading: loginLoading } = useLogin();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    } as LoginFormValues,
    validators: {
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("Login attempt:", JSON.stringify(value, null, 2));

      const result = await performLogin({
        email: value.email,
        password: value.password,
      });

      if (result.success) {
        closeLoginModalAndClear();
      }
    },
  });

  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    form.reset();
    emailInputRef.current?.focus();
  }, [loginFormResetKey, form]);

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
          onClick={closeLoginModalAndClear}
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
              Account Log In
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
            <form.Field name="email">
              {(field) => (
                <TanStackFormInput
                  field={field}
                  ref={emailInputRef}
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

            <form.Subscribe
              selector={(state) => state.isValid && !state.isPristine}
            >
              {(canSubmit) => (
                <button
                  className={cn(
                    "w-full text-sm sm:text-base p-2 sm:p-3 mt-2 sm:mt-3",
                    "border-none rounded-md",
                    "transition-all duration-500 ease-in-out",
                    canSubmit && !loginLoading
                      ? "bg-primary text-white cursor-pointer hover:bg-primary/90"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                  disabled={!canSubmit || loginLoading}
                  type="submit"
                >
                  {loginLoading ? "Signing In..." : "Log In"}
                </button>
              )}
            </form.Subscribe>
          </form>
          
          <div className="px-0 sm:px-1 md:px-2 lg:px-3 py-2 sm:py-3 text-xs sm:text-sm flex justify-between flex-wrap gap-1">
            <a className="text-primary cursor-pointer hover:text-primary/80" onClick={switchToForgotPassword}>
              Forgot Password?
            </a>
            <a
              className="text-primary cursor-pointer hover:text-primary/80"
              onClick={switchToRegister}
            >
              Register Now
            </a>
          </div>

          <div className="flex justify-center text-xs text-gray-400 font-medium px-0 py-2 sm:py-3 gap-2 before:content-[''] before:block before:self-center before:h-px before:grow before:bg-gray-300 after:content-[''] after:block after:self-center after:h-px after:grow after:bg-gray-300">
            <span className="whitespace-nowrap text-xs sm:text-sm">More Login Methods</span>
          </div>

          <div className="flex justify-center mt-1 sm:mt-2 pt-0 px-2 sm:px-3 pb-2 sm:pb-3 gap-2 sm:gap-3 text-xl sm:text-2xl text-gray-400 font-medium">
            <a
              href="#"
              className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full border border-gray-200 hover:bg-gray-50"
            >
              <span className="text-sm">G</span>
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700"
            >
              <span className="text-sm">f</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;