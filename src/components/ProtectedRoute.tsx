import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAuth?: boolean;
  requireRole?: string;
}

const ProtectedRoute = ({ children, requireAuth = true, requireRole }: ProtectedRouteProps) => {
  const { user, userRole } = useAuth();
  const location = useLocation();

  // If authentication is required but user is not logged in
  if (requireAuth && !user) {
    // Redirect to auth page with return url
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If specific role is required but user doesn't have it
  if (requireRole && userRole !== requireRole) {
    // Redirect to home page
    return <Navigate to="/" replace />;
  }

  // If all checks pass, render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;