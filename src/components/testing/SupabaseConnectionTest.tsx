import React, { useState, useEffect } from 'react';
import { supabase, SupabaseAuth, testSupabaseConnection } from '@/integrations/supabase';

const SupabaseConnectionTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('testing');
  const [details, setDetails] = useState<any>({});
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      setConnectionStatus('testing');
      
      // Test connection
      const connectionResult = await testSupabaseConnection();
      
      // Get current user
      const { user: currentUser } = await SupabaseAuth.getCurrentUser();
      
      setDetails(connectionResult);
      setUser(currentUser);
      setConnectionStatus(connectionResult.connected ? 'connected' : 'failed');
      setError(connectionResult.error);
      
    } catch (err) {
      console.error('Connection test failed:', err);
      setConnectionStatus('failed');
      setError(err);
    }
  };

  const testSignUp = async () => {
    try {
      const testEmail = 'test@example.com';
      const testPassword = 'testpassword123';
      
      const { user, error } = await SupabaseAuth.signUp(testEmail, testPassword);
      
      if (error) {
        alert('Sign up test failed: ' + error.message);
      } else {
        alert('Sign up test successful! Check your email for confirmation.');
      }
    } catch (err) {
      alert('Sign up test error: ' + err.message);
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-green-600';
      case 'failed': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected': return '✅';
      case 'failed': return '❌';
      default: return '🔄';
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">🔍 Supabase Connection Test</h2>
      
      {/* Status */}
      <div className="mb-6">
        <div className={`text-lg font-semibold ${getStatusColor()}`}>
          {getStatusIcon()} Status: {connectionStatus.toUpperCase()}
        </div>
      </div>

      {/* Configuration Details */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">📋 Configuration</h3>
        <div className="bg-gray-100 p-3 rounded text-sm">
          <div>URL: {details.config?.url || 'Not loaded'}</div>
          <div>Has Key: {details.config?.hasKey ? '✅ Yes' : '❌ No'}</div>
          <div>Project ID: {details.config?.projectId || 'Not loaded'}</div>
          <div>Has Session: {details.hasSession ? '✅ Yes' : 'ℹ️ No'}</div>
        </div>
      </div>

      {/* User Status */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">👤 User Status</h3>
        <div className="bg-gray-100 p-3 rounded text-sm">
          {user ? (
            <div>
              <div>✅ Authenticated</div>
              <div>Email: {user.email}</div>
              <div>ID: {user.id}</div>
            </div>
          ) : (
            <div>ℹ️ Not authenticated (this is normal)</div>
          )}
        </div>
      </div>

      {/* Error Details */}
      {error && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2 text-red-600">❌ Error Details</h3>
          <div className="bg-red-100 p-3 rounded text-sm text-red-800">
            {error.message || JSON.stringify(error)}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={checkConnection}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          🔄 Recheck Connection
        </button>
        
        {connectionStatus === 'connected' && (
          <button
            onClick={testSignUp}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            🧪 Test Sign Up
          </button>
        )}
      </div>

      {/* Next Steps */}
      {connectionStatus === 'connected' && (
        <div className="mt-6 p-4 bg-green-50 rounded">
          <h3 className="text-lg font-semibold text-green-800 mb-2">🎉 Connection Successful!</h3>
          <div className="text-green-700 text-sm">
            <p>Your Supabase is working perfectly. Next steps:</p>
            <ul className="list-disc list-inside mt-2">
              <li>Create database tables in your Supabase dashboard</li>
              <li>Run the provided SQL scripts</li>
              <li>Start building your Indian Tales features!</li>
            </ul>
          </div>
        </div>
      )}

      {connectionStatus === 'failed' && (
        <div className="mt-6 p-4 bg-red-50 rounded">
          <h3 className="text-lg font-semibold text-red-800 mb-2">❌ Connection Failed</h3>
          <div className="text-red-700 text-sm">
            <p>Troubleshooting steps:</p>
            <ul className="list-disc list-inside mt-2">
              <li>Check your .env file has correct values</li>
              <li>Verify your Supabase project is active</li>
              <li>Confirm your internet connection</li>
              <li>Check Supabase dashboard for any issues</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupabaseConnectionTest;