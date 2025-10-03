// Quick Supabase Status Check
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

console.log('🔍 SUPABASE STATUS CHECK\n');

// Check 1: Environment Variables
console.log('1️⃣ Environment Variables:');
console.log('   URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
console.log('   Key:', supabaseKey ? '✅ Set' : '❌ Missing');
console.log('   URL Value:', supabaseUrl);
console.log('   Key Preview:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'Not found');

if (!supabaseUrl || !supabaseKey) {
  console.log('\n❌ CRITICAL: Missing environment variables!');
  console.log('Check your .env file has:');
  console.log('VITE_SUPABASE_URL=https://your-project.supabase.co');
  console.log('VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key');
  process.exit(1);
}

// Check 2: Client Creation
console.log('\n2️⃣ Client Creation:');
try {
  const supabase = createClient(supabaseUrl, supabaseKey);
  console.log('   Client:', '✅ Created successfully');
  
  // Check 3: Basic Connection
  console.log('\n3️⃣ Connection Test:');
  
  supabase.auth.getSession()
    .then(({ data, error }) => {
      if (error) {
        console.log('   Connection:', '❌ Error -', error.message);
      } else {
        console.log('   Connection:', '✅ Successful');
        console.log('   Session:', data.session ? '✅ Active' : 'ℹ️ No session (normal)');
        
        console.log('\n🎉 SUPABASE IS WORKING!');
        console.log('\n📋 Your setup is ready for:');
        console.log('   • User authentication');
        console.log('   • Database operations');
        console.log('   • File storage');
        console.log('\n🚀 Next: Create tables in your Supabase dashboard');
      }
    })
    .catch(err => {
      console.log('   Connection:', '❌ Failed -', err.message);
      console.log('\n🔧 Troubleshooting:');
      console.log('   1. Check internet connection');
      console.log('   2. Verify Supabase project is active');
      console.log('   3. Confirm API keys are correct');
    });
  
} catch (err) {
  console.log('   Client:', '❌ Failed to create -', err.message);
}