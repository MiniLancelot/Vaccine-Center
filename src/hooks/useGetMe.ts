import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { getMeApi } from '@/services/vaccine/api/getMeApi';
import { toast } from 'react-toastify';

interface UserProfile {
  username: string;
  email: string;
  id?: string;
  role?: string;
}

const fetchUserProfile = async () => {
  const response = await getMeApi();
  
  if (response.data?.username && response.data?.email) {
    return response.data as UserProfile;
  } else {
    throw new Error("Invalid user data format");
  }
};

export const useGetMe = () => {
  const { login, clearAuth, isAuthenticated, accessToken } = useAuthStore();

  const query = useQuery<UserProfile, Error>({
    queryKey: ['auth', 'me', accessToken],
    queryFn: fetchUserProfile,
    enabled: !!isAuthenticated && !!accessToken,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    retry: (failureCount, error) => {
      // Don't retry on 401 errors
      const axiosError = error as {
        response?: { status?: number };
      };
      if (axiosError?.response?.status === 401) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Handle success and error in useEffect instead of callbacks
  useEffect(() => {
    if (query.data && accessToken) {
      // Update the auth store with the fetched user data
      login(query.data, accessToken);
    }
  }, [query.data, accessToken, login]);

  useEffect(() => {
    if (query.error) {
      console.error("Get user profile error:", query.error);
      const axiosError = query.error as {
        response?: { status?: number };
        code?: string;
      };
      
      if (axiosError.response?.status === 401) {
        // Token is invalid, clear auth state
        clearAuth();
        toast.error("Session expired. Please log in again.");
      } else {
        toast.error("Failed to fetch user profile");
      }
    }
  }, [query.error, clearAuth]);  
  
  return query;
};