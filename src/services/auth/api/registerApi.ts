import { identity } from "@/services/axios";

type RegisterData = {
  username: string;
  email: string;
  password: string;
};

export const registerApi = async (data: RegisterData) => {
  try {
    const response = await identity("/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error("Registration failed:", error);
    throw error;
  }
};