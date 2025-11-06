import { useAuthStore } from '@/store/authStore';
import { logoutApi } from '@/services/auth/api/logoutApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { paths } from '@/routes/paths';

export const useLogout = () => {
  const { clearAuth, accessToken } = useAuthStore();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      // Only call logout API if we have an access token
      if (accessToken) {
        // Call backend to invalidate refresh token and clear server-side session
        await logoutApi();
        toast.success('Logged out successfully');
      } else {
        // No token means already logged out, just clear local state
        toast.info('Already logged out');
      }
    } catch (error) {
      console.error('Logout API error:', error);
      // Even if the API call fails, we should still clear local state
      // This handles cases where the token is expired or server is unreachable
      toast.warning('Logged out locally (server may be unreachable)');
    } finally {
      // Always clear auth state and redirect, regardless of API success/failure
      clearAuth();
      navigate(paths.root);
    }
  };

  return { logout };
};