import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AboutMeSimple = () => {
  const { user, userRole, loading } = useAuth();

  console.log('AboutMeSimple - Debug Info:', {
    user: user ? 'User exists' : 'No user',
    userEmail: user?.email,
    userRole,
    loading
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center mt-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center mt-16">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Not Authenticated</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please log in to view your profile</p>
            <p className="text-sm text-gray-500 mt-2">Debug: User is null</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>About Me - Simple Test</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>User ID:</strong> {user.id}</p>
              <p><strong>Role:</strong> {userRole || 'Loading...'}</p>
              <p><strong>Created:</strong> {user.created_at}</p>
              
              <div className="mt-6 p-4 bg-green-100 rounded">
                <p className="text-green-800">✅ About Me page is working!</p>
                <p className="text-sm text-green-600">If you can see this, the page loads correctly.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AboutMeSimple;