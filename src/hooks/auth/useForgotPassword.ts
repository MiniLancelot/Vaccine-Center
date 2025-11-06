import { useMutation } from '@tanstack/react-query';
import { sendVerificationCodeApi, verifyCodeApi, resetPasswordApi } from '@/services/auth/api/forgotPasswordApi';
import { toast } from 'react-toastify';
import axios from 'axios';

export const useSendVerificationCode = () => {
  return useMutation({
    mutationFn: sendVerificationCodeApi,
    onSuccess: (response) => {
      if (response.data?.success) {
        toast.success("Verification code sent to your email!");
      } else {
        toast.error("Failed to send verification code");
      }
    },
    onError: (error: unknown) => {
      console.error("Send verification code error:", error);
      let errorMessage = "Failed to send verification code. Please try again.";
      
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          errorMessage = "Email not found. Please check your email address.";
        } else if (error.response?.status === 429) {
          errorMessage = "Too many requests. Please try again later.";
        } else if (error.code === "ERR_NETWORK") {
          errorMessage = "Network error. Please check your internet connection.";
        }
      }
      
      toast.error(errorMessage);
    },
  });
};

export const useVerifyCode = () => {
  return useMutation({
    mutationFn: verifyCodeApi,
    onSuccess: (response) => {
      if (response.data?.success) {
        toast.success("Verification code verified successfully!");
      } else {
        toast.error("Invalid verification code");
      }
    },
    onError: (error: unknown) => {
      console.error("Verify code error:", error);
      let errorMessage = "Invalid verification code. Please try again.";
      
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          errorMessage = "Invalid or expired verification code.";
        } else if (error.response?.status === 429) {
          errorMessage = "Too many attempts. Please try again later.";
        } else if (error.code === "ERR_NETWORK") {
          errorMessage = "Network error. Please check your internet connection.";
        }
      }
      
      toast.error(errorMessage);
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: (response) => {
      if (response.data?.success) {
        toast.success("Password reset successfully! You can now log in with your new password.");
      } else {
        toast.error("Failed to reset password");
      }
    },
    onError: (error: unknown) => {
      console.error("Reset password error:", error);
      let errorMessage = "Failed to reset password. Please try again.";
      
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          errorMessage = "Invalid request. Please try the process again.";
        } else if (error.response?.status === 429) {
          errorMessage = "Too many attempts. Please try again later.";
        } else if (error.code === "ERR_NETWORK") {
          errorMessage = "Network error. Please check your internet connection.";
        }
      }
      
      toast.error(errorMessage);
    },
  });
};