import { privateIdentity } from "@/services/axios";

export const logoutApi = async () => {
  try {
    const response = await privateIdentity.post("/logout");
    return response.data;
  } catch (error) {
    console.error("Logout API failed:", error);
    throw error;
  }
};