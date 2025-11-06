import { identity } from "@/services/axios";
import axios from "axios";

export const refreshTokenApi = async () => {
  try {
    console.log('Attempting to refresh token...');
    const response = await identity("/refresh-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log('Refresh token response:', response);
    return response;
  } catch (error) {
    console.error("Token refresh failed:", error);
    // Log more details about the error
    if (axios.isAxiosError(error)) {
      console.error("Error details:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
    }
    throw error;
  }
};