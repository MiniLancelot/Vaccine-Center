import { identity } from "@/services/axios";

type LoginData = {
  email: string;
  password: string;
};

export const loginApi = async (data: LoginData) => {
  try {
    const response = await identity("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};