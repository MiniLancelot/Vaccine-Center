import axios from "axios";
import type { AxiosInstance, AxiosResponse } from "axios";
import { useAuthStore } from "@/store/authStore";
import { baseUrl } from "@/constants/baseUrl";

const createAxiosInstance = (servicePath: string) => {
  return axios.create({
    baseURL: `${baseUrl}/${servicePath}`,
    responseType: "json",
    withCredentials: true,
  });
};

const identity = createAxiosInstance("auth");
const user = createAxiosInstance("user-service");
const vaccine = createAxiosInstance("vaccine-service");

// Create a private axios instance that requires authentication
const createPrivateAxiosInstance = (servicePath: string): AxiosInstance => {
  const instance = axios.create({
    baseURL: `${baseUrl}/${servicePath}`,
    responseType: "json",
    withCredentials: true,
  });

  // Request interceptor to add access token
  instance.interceptors.request.use(
    (config) => {
      const { accessToken } = useAuthStore.getState();
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor to handle token refresh
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          // Attempt to refresh the token
          const refreshResponse = await identity("/refresh", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (refreshResponse.data?.accessToken) {
            const { user } = useAuthStore.getState();
            // Only update if we have user data, otherwise the /me endpoint will be called elsewhere
            if (user) {
              useAuthStore.getState().login(user, refreshResponse.data.accessToken);
            } else {
              // Just update the token, user data will be fetched by other components
              useAuthStore.setState({ accessToken: refreshResponse.data.accessToken, isAuthenticated: true });
            }

            // Retry the original request with the new token
            originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`;
            return instance(originalRequest);
          }
        } catch (refreshError) {
          // Refresh failed, clear auth state and redirect to login
          useAuthStore.getState().clearAuth();
          // You might want to redirect to login page here
          window.location.href = '/';
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

// Private instances that require authentication
const privateIdentity = createPrivateAxiosInstance("auth");
const privateUser = createPrivateAxiosInstance("user-service");
const privateVaccine = createPrivateAxiosInstance("vaccine-service");

export { identity, user, vaccine, privateIdentity, privateUser, privateVaccine };