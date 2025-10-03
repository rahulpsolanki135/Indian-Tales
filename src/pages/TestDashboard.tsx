import React from 'react';
import { useAuth } from '@/hooks/useAuth';

const TestDashboard = () => {
  const { user, userRole, loading } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Test Dashboard</h1>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-100 rounded">
              <p className="text-green-800 font-semibold">✅ Protected route is working!</p>
              <p className="text-sm text-green-600">If you can see this, the dashboard loads correctly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 p-3 rounded">
                <strong>User:</strong> {user ? user.email : 'No user'}
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <strong>Role:</strong> {userRole || 'Loading...'}
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <strong>User ID:</strong> {user?.id || 'N/A'}
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <strong>Loading:</strong> {loading ? 'Yes' : 'No'}
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded">
              <p className="text-blue-800 font-medium">Dashboard Status:</p>
              <p className="text-blue-600 text-sm">This is a test dashboard to verify protected routes are working.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDashboard;