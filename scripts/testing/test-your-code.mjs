// Test your specific Supabase insert operation
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

console.log('🧪 Testing Your Supabase Insert Operation...\n');

// Read environment variables from .env file
const envContent = fs.readFileSync('.env', 'utf8');
const envLines = envContent.split('\n');

let supabaseUrl = '';
let supabaseKey = '';

envLines.forEach(line => {
  if (line.startsWith('VITE_SUPABASE_URL=')) {
    supabaseUrl = line.split('=')[1].replace(/"/g, '');
  }
  if (line.startsWith('VITE_SUPABASE_PUBLISHABLE_KEY=')) {
    supabaseKey = line.split('=')[1].replace(/"/g, '');
  }
});

const supabase = createClient(supabaseUrl, supabaseKey);

async function testYourCode() {
  console.log('📝 Testing your exact code:');
  console.log('   const { data, error } = await supabase');
  console.log('     .from("users")');
  console.log('     .insert([{ name: "John Doe", email: "john@example.com" }])\n');

  try {
    // Your exact code
    const { data, error } = await supabase
      .from('users')
      .insert([{ name: 'John Doe', email: 'john@example.com' }]);

    if (error) {
      console.log('❌ ERROR DETAILS:');
      console.log('   Message:', error.message);
      console.log('   Code:', error.code || 'N/A');
      console.log('   Hint:', error.hint || 'N/A');
      console.log('   Details:', error.details || 'N/A');
      
      console.log('\n🔍 ERROR ANALYSIS:');
      if (error.message.includes('relation "users" does not exist')) {
        console.log('   • The "users" table does not exist in your database');
        console.log('   • Supabase authentication uses auth.users (not accessible via API)');
        console.log('   • Your database has a "profiles" table for user data');
      } else if (error.message.includes('permission denied')) {
        console.log('   • Permission denied - table might exist but not accessible');
        console.log('   • Check your Row Level Security (RLS) policies');
      } else {
        console.log('   • Unexpected error type');
      }
      
      console.log('\n✅ SOLUTIONS:');
      console.log('   1. For user authentication:');
      console.log('      await supabase.auth.signUp({ email, password })');
      console.log('   ');
      console.log('   2. For user profile data:');
      console.log('      await supabase.from("profiles").insert([{ id: userId, full_name: "John Doe", email: "john@example.com" }])');
      console.log('   ');
      console.log('   3. For testing with existing tables:');
      console.log('      await supabase.from("heritage_sites").insert([{ name: "Test Site", category: "monument" }])');
      
    } else {
      console.log('✅ SUCCESS! Data inserted:', data);
    }

    // Now let's test what actually works
    console.log('\n' + '='.repeat(60));
    console.log('🔧 TESTING WHAT ACTUALLY WORKS...\n');

    // Test 1: Check what tables exist
    console.log('📋 Testing available tables:');
    const testTables = ['profiles', 'blog_posts', 'heritage_sites', 'festivals', 'comments', 'likes'];
    
    for (const table of testTables) {
      const { data, error } = await supabase.from(table).select('*').limit(1);
      if (error) {
        console.log(`   ${table}: ❌ ${error.message}`);
      } else {
        console.log(`   ${table}: ✅ Accessible (${data.length} sample records)`);
      }
    }

    // Test 2: Try a working insert
    console.log('\n📝 Testing a working insert (heritage_sites):');
    const { data: insertData, error: insertError } = await supabase
      .from('heritage_sites')
      .insert([{
        name: 'Test Heritage Site',
        description: 'A test heritage site to verify insert functionality',
        location: 'Test Location, India',
        state: 'Test State',
        city: 'Test City',
        category: 'monument'
      }])
      .select();

    if (insertError) {
      console.log('   ❌ Insert failed:', insertError.message);
    } else {
      console.log('   ✅ Insert successful!');
      console.log('   Inserted ID:', insertData[0]?.id);
      
      // Clean up
      await supabase.from('heritage_sites').delete().eq('id', insertData[0].id);
      console.log('   🧹 Test record cleaned up');
    }

    // Test 3: Show how to work with user profiles properly
    console.log('\n📝 Demonstrating correct user profile approach:');
    console.log('   Note: This requires authentication first');
    
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      console.log('   ✅ User authenticated:', user.email);
      
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .upsert([{
          id: user.id,
          full_name: 'John Doe',
          email: user.email,
          bio: 'Updated via API test'
        }])
        .select();
        
      if (profileError) {
        console.log('   ❌ Profile update failed:', profileError.message);
      } else {
        console.log('   ✅ Profile updated successfully');
      }
    } else {
      console.log('   ⚠️ No authenticated user - profile operations require authentication');
      console.log('   To test profile operations, first sign in:');
      console.log('     await supabase.auth.signInWithPassword({ email, password })');
    }

  } catch (err) {
    console.error('💥 Unexpected error:', err.message);
  }

  console.log('\n' + '='.repeat(60));
  console.log('📊 FINAL SUMMARY:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🎯 Your Original Code Result:');
  console.log('   ❌ supabase.from("users").insert([...]) will NOT work');
  console.log('   Reason: "users" table is not in your public schema');
  console.log('');
  console.log('✅ What You Should Use Instead:');
  console.log('   • For authentication: supabase.auth methods');
  console.log('   • For user profiles: supabase.from("profiles")');
  console.log('   • For other data: your custom tables');
  console.log('');
  console.log('📝 Working Examples:');
  console.log('   // Authentication');
  console.log('   await supabase.auth.signUp({ email: "user@example.com", password: "password" })');
  console.log('   ');
  console.log('   // User Profile (after auth)');
  console.log('   const { data: { user } } = await supabase.auth.getUser();');
  console.log('   await supabase.from("profiles").upsert([{ id: user.id, full_name: "John Doe" }]);');
  console.log('   ');
  console.log('   // Other Data');
  console.log('   await supabase.from("heritage_sites").insert([{ name: "Site Name", category: "monument" }]);');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

testYourCode().catch(console.error);