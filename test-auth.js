// Simple test to check current authentication state
import { supabase } from './src/integrations/supabase/client.js';

async function testAuth() {
  try {
    // Check current session
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('Session error:', error);
      return;
    }
    
    if (session) {
      console.log('Current user:', session.user.email);
      
      // Check profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
        
      if (profileError) {
        console.error('Profile error:', profileError);
      } else {
        console.log('Profile data:', profile);
        console.log('User role:', profile.role || 'No role set');
      }
    } else {
      console.log('No active session');
    }
  } catch (err) {
    console.error('Test error:', err);
  }
}

testAuth();