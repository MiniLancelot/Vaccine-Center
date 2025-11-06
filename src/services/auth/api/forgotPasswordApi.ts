import { privateIdentity } from "@/services/axios";

// Send verification code to email
export const sendVerificationCodeApi = async (data: { email: string }) => {
  try {
    const response = await privateIdentity("/auth/forgot-password/send-code", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data,
    });
    return response;
  } catch (error) {
    console.error("Send verification code failed:", error);
    throw error;
  }
};

// Verify the code
export const verifyCodeApi = async (data: { email: string; verificationCode: string }) => {
  try {
    const response = await privateIdentity("/auth/forgot-password/verify-code", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data,
    });
    return response;
  } catch (error) {
    console.error("Verify code failed:", error);
    throw error;
  }
};

// Reset password
export const resetPasswordApi = async (data: { 
  email: string; 
  verificationCode: string; 
  newPassword: string 
}) => {
  try {
    const response = await privateIdentity("/auth/forgot-password/reset", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data,
    });
    return response;
  } catch (error) {
    console.error("Reset password failed:", error);
    throw error;
  }
};