import { useState } from 'react';
import { registerApi } from '@/services/auth/api/registerApi';
import { toast } from 'react-toastify';

type RegisterData = {
  username: string;
  email: string;
  password: string;
};

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);

  const performRegister = async (credentials: RegisterData) => {
    setIsLoading(true);
    try {
      const response = await registerApi(credentials);
      
      // Check if registration was successful based on your API response structure
      if (response.data?.success && response.data?.message) {
        toast.success(response.data.message || "Registration successful! Please check your email for verification code.");
        return { success: true, data: response.data };
      } else {
        toast.error("Registration failed. Please try again.");
        return { success: false, error: "Registration failed" };
      }
    } catch (error) {
      console.error("Registration error:", error);
      const axiosError = error as {
        response?: { status?: number; data?: { message?: string } };
        code?: string;
      };
      
      let errorMessage = "Registration failed. Please try again.";
      
      if (axiosError.response?.data?.message) {
        errorMessage = axiosError.response.data.message;
      } else if (axiosError.response?.status === 400) {
        errorMessage = "Invalid registration data. Please check your inputs.";
      } else if (axiosError.response?.status === 409) {
        errorMessage = "Email or username already exists.";
      } else if (axiosError.code === "ERR_NETWORK") {
        errorMessage = "Network error. Please check your internet connection.";
      }
      
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  return { performRegister, isLoading };
};