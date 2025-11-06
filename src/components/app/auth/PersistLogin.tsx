import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { refreshTokenApi } from '@/services/auth/api/refreshApi';
import { jwtDecode } from 'jwt-decode';
import type { JWTPayload } from '@/types/jwt';

interface PersistLoginProps {
  children: React.ReactNode;
}

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
  </div>
);

const PersistLogin = ({ children }: PersistLoginProps) => {
  const { isAuthenticated, login, clearAuth, setLoading, isLoading } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const verifyRefreshToken = async () => {
      try {
        setLoading(true);
        console.log('Attempting to refresh token...');
        const response = await refreshTokenApi();
        
        // console.log('Refresh API response:', response);
        
        // Handle your API response structure (similar to login)
        if (response.data?.success && response.data?.data?.access_token) {
          if (isMounted) {
            try {
              // Decode the JWT token to get user information
              const decodedToken = jwtDecode<JWTPayload>(response.data.data.access_token);
              const userData = {
                // username: decodedToken.UserInfo.username,
                email: decodedToken.email,
                role: decodedToken.role,
                id: decodedToken.user_id
              };

              if (userData?.email && userData?.id) {
                login(userData, response.data.data.access_token);
                console.log('Token refreshed and user data decoded successfully');
              } else {
                console.log('Invalid token data after refresh');
                clearAuth();
              }
            } catch (tokenError) {
              console.log('Failed to decode token:', tokenError);
              clearAuth();
            }
          }
        } else {
          console.log('No access token in refresh response');
          if (isMounted) {
            clearAuth();
          }
        }
      } catch (error) {
        console.log('No valid refresh token found:', error);
        if (isMounted) {
          clearAuth();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          setIsInitialized(true);
        }
      }
    };

    // Always attempt refresh on initial load, unless already initialized
    if (!isInitialized) {
      verifyRefreshToken();
    }

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, login, clearAuth, setLoading, isInitialized]);

  // Show loading while checking for refresh token
  if (!isInitialized || isLoading) {
    return <LoadingSpinner />;
  }

  return <>{children}</>;
};

export default PersistLogin;