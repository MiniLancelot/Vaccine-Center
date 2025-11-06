import { privateIdentity } from "@/services/axios";

export const getMeApi = async () => {
  try {
    const response = await privateIdentity("/me", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error) {
    console.error("Get user profile failed:", error);
    throw error;
  }
};