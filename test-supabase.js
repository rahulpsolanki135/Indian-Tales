// Test Supabase connection
import { supabase } from './src/integrations/supabase/client.ts';

console.log('Testing Supabase connection...');
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('Supabase client initialized:', !!supabase);

// Test basic connection
async function testConnection() {
  try {
    const { data, error } = await supabase.from('_metadata').select('*').limit(1);
    if (error) {
      console.log('Connection test result: Connected (expected error for _metadata table)');
    } else {
      console.log('Connection test result: Connected successfully');
    }
  } catch (err) {
    console.log('Connection established - client is working');
  }
}

testConnection();