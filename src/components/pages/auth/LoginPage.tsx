import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { motion } from "motion/react";
import { useNavigate, Link } from "react-router-dom";
import { paths } from "@/routes/paths";
import { useLogin } from '@/hooks/auth/useLogin';
import TanStackFormInput from "@/components/Inputs/TanStackFormInput";
import TanStackPasswordInput from "@/components/Inputs/TanStackPasswordInput";
import { Button } from "@/components/ui/button";

type LoginFormValues = {
  email: string;
  password: string;
};

const loginSchema = z.object({
  email: z.string().email("Invalid email").min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const LoginPage = () => {
  const { performLogin, isLoading: loginLoading } = useLogin();
  const navigate = useNavigate();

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
        navigate(paths.root);
      }
    },
  });

  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-primary/5 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <Link to={paths.root} className="inline-block mb-4">
              <h1 className="text-3xl font-bold text-primary">VaxHub</h1>
            </Link>
            <p className="text-lg text-gray-600 font-medium">Welcome Back</p>
            <p className="text-sm text-gray-500">Sign in to your account</p>
          </div>

          {/* Login Form */}
          <form
            className="space-y-6"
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
                  placeholder="Enter your email"
                  label="Email Address"
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <TanStackPasswordInput
                  field={field}
                  name="password"
                  placeholder="Enter your password"
                  label="Password"
                  showToggle={true}
                  showClear={true}
                />
              )}
            </form.Field>

            <form.Subscribe
              selector={(state) => state.isValid && !state.isPristine}
            >
              {(canSubmit) => (
                <Button
                  className={cn(
                    "w-full py-3 text-base font-medium",
                    "transition-all duration-200",
                    canSubmit && !loginLoading
                      ? "bg-primary hover:bg-primary/90 text-white"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                  disabled={!canSubmit || loginLoading}
                  type="submit"
                >
                  {loginLoading ? "Signing In..." : "Sign In"}
                </Button>
              )}
            </form.Subscribe>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center space-y-4">
            <Link 
              to="/forgot-password" 
              className="text-primary hover:text-primary/80 text-sm font-medium"
            >
              Forgot your password?
            </Link>
            
            <div className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link 
                to={paths.signup} 
                className="text-primary hover:text-primary/80 font-medium"
              >
                Sign up here
              </Link>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <Link 
              to={paths.root} 
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              ← Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;