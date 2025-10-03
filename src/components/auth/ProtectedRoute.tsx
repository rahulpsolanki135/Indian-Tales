import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAuth?: boolean;
  requireRole?: string;
}

const ProtectedRoute = ({ children, requireAuth = true, requireRole }: ProtectedRouteProps) => {
  const { user, userRole, loading } = useAuth();
  const location = useLocation();

  // Debug logging
  console.log('ProtectedRoute Debug:', {
    user: user ? 'User exists' : 'No user',
    userEmail: user?.email,
    userRole,
    loading,
    requireAuth,
    requireRole,
    pathname: location.pathname
  });

  // Show loading state while auth is being determined
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  // If authentication is required but user is not logged in
  if (requireAuth && !user) {
    console.log('ProtectedRoute: Redirecting to auth - no user');
    // Redirect to auth page with return url
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If specific role is required but user doesn't have it
  if (requireRole && userRole !== requireRole) {
    console.log('ProtectedRoute: Redirecting to home - insufficient role', { userRole, requireRole });
    // Redirect to home page
    return <Navigate to="/" replace />;
  }

  console.log('ProtectedRoute: Allowing access');
  // If all checks pass, render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;