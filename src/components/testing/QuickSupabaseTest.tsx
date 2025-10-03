// Add this to any React component to test Supabase
import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

const QuickSupabaseTest = () => {
  const [status, setStatus] = useState('Checking...');
  const [details, setDetails] = useState('');

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      // Test basic connection
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        setStatus('❌ Connection Error');
        setDetails(error.message);
      } else {
        setStatus('✅ Connected!');
        setDetails(`Session: ${data.session ? 'Active' : 'None (normal)'}`);
      }
    } catch (err) {
      setStatus('❌ Failed');
      setDetails(err.message);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #ccc', 
      borderRadius: '8px', 
      margin: '20px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>🔍 Supabase Connection Test</h3>
      <p><strong>Status:</strong> {status}</p>
      <p><strong>Details:</strong> {details}</p>
      <button onClick={testConnection} style={{
        padding: '8px 16px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}>
        Test Again
      </button>
    </div>
  );
};

export default QuickSupabaseTest;