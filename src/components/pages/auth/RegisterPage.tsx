import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { motion } from "motion/react";
import { useNavigate, Link } from "react-router-dom";
import { paths } from "@/routes/paths";
import { useRegister } from '@/hooks/auth/useRegister';
import TanStackFormInput from "@/components/Inputs/TanStackFormInput";
import TanStackPasswordInput from "@/components/Inputs/TanStackPasswordInput";
import { Button } from "@/components/ui/button";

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

const RegisterPage = () => {
  const { performRegister, isLoading: registerLoading } = useRegister();
  const navigate = useNavigate();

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
        navigate(paths.signin);
      }
    },
  });

  const usernameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    usernameInputRef.current?.focus();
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
            <p className="text-lg text-gray-600 font-medium">Create Account</p>
            <p className="text-sm text-gray-500">Join us to manage your vaccines</p>
          </div>

          {/* Register Form */}
          <form
            className="space-y-6"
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
                  placeholder="Enter your username"
                  label="Username"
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

            <form.Field name="confirmPassword">
              {(field) => (
                <TanStackPasswordInput
                  field={field}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  label="Confirm Password"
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
                    canSubmit && !registerLoading
                      ? "bg-primary hover:bg-primary/90 text-white"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                  disabled={!canSubmit || registerLoading}
                  type="submit"
                >
                  {registerLoading ? "Creating Account..." : "Create Account"}
                </Button>
              )}
            </form.Subscribe>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center">
            <div className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link 
                to={paths.signin} 
                className="text-primary hover:text-primary/80 font-medium"
              >
                Sign in here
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

export default RegisterPage;