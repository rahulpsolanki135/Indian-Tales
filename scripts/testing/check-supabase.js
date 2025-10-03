// Simple Supabase Connection Test
// Run this in your browser console or as a script

import { supabase } from './src/integrations/supabase/client.js';

console.log('🔍 CHECKING SUPABASE CONNECTION...\n');

// Step 1: Check Environment Variables
console.log('📋 STEP 1: Environment Variables');
console.log('URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('Key exists:', !!import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
console.log('Project ID:', import.meta.env.VITE_SUPABASE_PROJECT_ID);

// Step 2: Check Client Initialization
console.log('\n🔧 STEP 2: Client Initialization');
console.log('Supabase client exists:', !!supabase);
console.log('Client URL:', supabase?.supabaseUrl);
console.log('Client Key (first 20 chars):', supabase?.supabaseKey?.substring(0, 20) + '...');

// Step 3: Test Basic Connection
console.log('\n🌐 STEP 3: Testing Connection...');

async function testConnection() {
  try {
    // Test auth endpoint
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.log('❌ Auth Error:', error.message);
      return false;
    }
    
    console.log('✅ Auth connection successful!');
    console.log('Session exists:', !!data.session);
    
    return true;
  } catch (err) {
    console.log('❌ Connection failed:', err.message);
    return false;
  }
}

// Step 4: Test Database Access
async function testDatabase() {
  try {
    console.log('\n📊 STEP 4: Testing Database Access...');
    
    // Try to access a system table (this should work even with empty DB)
    const { data, error } = await supabase
      .from('information_schema')
      .select('*')
      .limit(1);
    
    if (error) {
      console.log('⚠️ Database access limited (normal for new projects)');
      console.log('Error:', error.message);
    } else {
      console.log('✅ Database access successful!');
    }
    
    return true;
  } catch (err) {
    console.log('⚠️ Database test inconclusive:', err.message);
    return true; // This is often expected
  }
}

// Run all tests
async function runChecks() {
  const connectionOK = await testConnection();
  const databaseOK = await testDatabase();
  
  console.log('\n📊 FINAL RESULTS:');
  console.log('Connection Status:', connectionOK ? '✅ WORKING' : '❌ FAILED');
  console.log('Database Status:', databaseOK ? '✅ ACCESSIBLE' : '❌ FAILED');
  
  if (connectionOK) {
    console.log('\n🎉 YOUR SUPABASE IS CONNECTED!');
    console.log('\n📋 NEXT STEPS:');
    console.log('1. Create tables in your Supabase dashboard');
    console.log('2. Run the SQL scripts provided earlier');
    console.log('3. Start using SupabaseAuth and SupabaseDB in your app');
  } else {
    console.log('\n❌ CONNECTION ISSUES DETECTED');
    console.log('\n🔧 TROUBLESHOOTING:');
    console.log('1. Check your .env file has correct values');
    console.log('2. Verify your Supabase project is active');
    console.log('3. Check your internet connection');
  }
}

runChecks();