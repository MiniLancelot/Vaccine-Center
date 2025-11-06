import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { loginApi } from '@/services/auth/api/loginApi';
import { jwtDecode } from 'jwt-decode';
import { toast } from 'react-toastify';
import type { JWTPayload } from '@/types/jwt';

type LoginData = {
  email: string;
  password: string;
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();

  const performLogin = async (credentials: LoginData) => {
    setIsLoading(true);
    try {
      const response = await loginApi(credentials);
      
      // Check if login was successful based on your API response structure
      if (response.data?.success && response.data?.data?.access_token && response.data?.message === "Login successful") {
        try {
          // Decode the JWT token to get user information
          const decodedToken = jwtDecode<JWTPayload>(response.data.data.access_token);
          const userData = {
            email: decodedToken.email,
            role: decodedToken.role,
            id: decodedToken.user_id
          };
          
          if (userData?.email && userData?.id) {
            login(userData, response.data.data.access_token);
            toast.success("Login successful! Welcome back!");
            return { success: true, data: response.data.data };
          } else {
            toast.error("Invalid token data");
            return { success: false, error: "Invalid token data" };
          }
        } catch (tokenError) {
          console.error("Failed to decode token:", tokenError);
          toast.error("Login successful but failed to decode user data");
          return { success: false, error: "Failed to decode token" };
        }
      } else {
        toast.error("Invalid credentials. Please try again.");
        return { success: false, error: "Invalid credentials" };
      }
    } catch (error) {
      console.error("Login error:", error);
      const axiosError = error as {
        response?: { status?: number };
        code?: string;
      };
      
      let errorMessage = "Login failed. Please try again.";
      
      if (axiosError.response?.status === 400) {
        errorMessage = "Invalid email or password.";
      } else if (axiosError.response?.status === 429) {
        errorMessage = "Too many login attempts. Please try again later.";
      } else if (axiosError.code === "ERR_NETWORK") {
        errorMessage = "Network error. Please check your internet connection.";
      }
      
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  return { performLogin, isLoading };
};