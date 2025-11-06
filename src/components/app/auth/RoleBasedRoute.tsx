import { useAuthStore } from '@/store/authStore';
import { Navigate } from 'react-router-dom';

interface RoleBasedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
  redirectTo?: string;
}

const RoleBasedRoute = ({ 
  children, 
  allowedRoles, 
  redirectTo = "/" 
}: RoleBasedRouteProps) => {
  const { user, isAuthenticated } = useAuthStore();

  // If not authenticated, this should be handled by ProtectedRoute
  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  // Check if user's role is in the allowed roles
  const hasPermission = user.role && allowedRoles.includes(user.role);

  if (!hasPermission) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};

export default RoleBasedRoute;