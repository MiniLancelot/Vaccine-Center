import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useAuthModalStore } from '@/store/authModalStore';
import { toast } from 'react-toastify';
import { paths } from '@/routes/paths';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAuthStore();
  const { openLoginModal } = useAuthModalStore();
  const navigate = useNavigate();
  const hasShownToast = useRef(false);

  useEffect(() => {
    // Only redirect if not loading and not authenticated, and haven't shown toast yet
    if (!isLoading && !isAuthenticated && !hasShownToast.current) {
      hasShownToast.current = true;
      toast.error('Please log in to access this page');
      openLoginModal();
      navigate(paths.root);
    }
    
    // Reset flag when authenticated
    if (isAuthenticated) {
      hasShownToast.current = false;
    }
  }, [isAuthenticated, isLoading, navigate, openLoginModal]);

  // Show nothing while loading or if not authenticated
  if (isLoading || !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;