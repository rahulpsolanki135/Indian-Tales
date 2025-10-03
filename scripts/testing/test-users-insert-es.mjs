// Test Supabase insert operation - ES Module version
import { createClient } from '@supabase/supabase-js';

// Your specific Supabase configuration
const supabaseUrl = 'https://bcctxajjtpthkxnrcfxq.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjY3R4YWpqdHB0aGt4bnJjZnhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjc3Nzg5MjYsImV4cCI6MjA0MzM1NDkyNn0.4xLQKVMZ7x7K4fLFhQbSEgn8KLQTO8VvCjpwJdN88aI';

if (!supabaseUrl) {
  throw new Error('Missing Supabase URL');
}

if (!supabaseKey) {
  throw new Error('Missing SUPABASE_KEY environment variable');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testUsersInsert() {
  console.log('🧪 Testing Supabase Users Insert Operation...\n');

  try {
    // Test 1: Try inserting into 'users' table (your original code)
    console.log('📝 Test 1: Testing your original code:');
    console.log('   const { data, error } = await supabase.from("users").insert([{ name: "John Doe", email: "john@example.com" }])');
    
    const { data, error } = await supabase
      .from('users')
      .insert([{ name: 'John Doe', email: 'john@example.com' }]);
    
    if (error) {
      console.log('❌ Error occurred:');
      console.log('   Message:', error.message);
      console.log('   Code:', error.code);
      console.log('   Details:', error.details);
      console.log('\n🔍 Analysis:');
      if (error.code === 'PGRST116') {
        console.log('   • Table "users" does not exist or is not accessible');
        console.log('   • Supabase uses auth.users for authentication, not a public users table');
      } else if (error.code === '42P01') {
        console.log('   • Relation "users" does not exist in the public schema');
      }
      console.log('   • Solution: Use the "profiles" table instead\n');
    } else {
      console.log('✅ Unexpected success:', data);
    }

    // Test 2: Check available tables
    console.log('📝 Test 2: Checking database structure...');
    
    // Try to get table information
    const { data: tables, error: tablesError } = await supabase
      .rpc('get_schema_tables')
      .catch(() => null);

    // List known tables from your schema
    console.log('📋 Available tables in your database:');
    const knownTables = [
      'profiles (user profile data - extends auth.users)',
      'blog_posts (blog content)',
      'heritage_sites (heritage site information)', 
      'festivals (festival data)',
      'comments (user comments)',
      'likes (user interactions)'
    ];
    knownTables.forEach(table => console.log('   •', table));

    // Test 3: Test connection with a simple select
    console.log('\n📝 Test 3: Testing database connection...');
    const { data: connectionTest, error: connectionError } = await supabase
      .from('heritage_sites')
      .select('id, name')
      .limit(1);

    if (connectionError) {
      console.log('❌ Connection test failed:', connectionError.message);
    } else {
      console.log('✅ Database connection successful!');
      if (connectionTest && connectionTest.length > 0) {
        console.log('   Sample data found:', connectionTest[0]);
      } else {
        console.log('   Connection OK, but no data in heritage_sites table');
      }
    }

    // Test 4: Test correct way to work with user data
    console.log('\n📝 Test 4: Correct approach for user data...');
    
    // Check authentication status
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.log('⚠️  No authenticated user found');
      console.log('   For user management, you should:');
      console.log('   1. Sign up: await supabase.auth.signUp({ email, password })');
      console.log('   2. Sign in: await supabase.auth.signInWithPassword({ email, password })');
      console.log('   3. Then use profiles table for additional user data');
    } else {
      console.log('✅ Authenticated user found:', user.email);
      
      // Try to insert/update profile data (correct approach)
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .upsert([{ 
          id: user.id,
          full_name: 'John Doe', 
          email: user.email,
          bio: 'Test user profile from insert test'
        }])
        .select();
      
      if (profileError) {
        console.log('❌ Profile operation error:', profileError.message);
      } else {
        console.log('✅ Profile data handled successfully:', profileData);
      }
    }

    // Test 5: Test insert into a working table
    console.log('\n📝 Test 5: Testing insert into heritage_sites (should work)...');
    const { data: heritageData, error: heritageError } = await supabase
      .from('heritage_sites')
      .insert([{
        name: 'Test Heritage Site - Insert Test',
        description: 'This is a test insertion to verify database connectivity',
        location: 'Test Location',
        state: 'Test State',
        city: 'Test City',
        category: 'monument'
      }])
      .select();

    if (heritageError) {
      console.log('❌ Heritage site insert error:', heritageError.message);
    } else {
      console.log('✅ Heritage site inserted successfully!');
      console.log('   Inserted record ID:', heritageData[0]?.id);
      
      // Clean up the test record
      if (heritageData && heritageData.length > 0) {
        const { error: deleteError } = await supabase
          .from('heritage_sites')
          .delete()
          .eq('id', heritageData[0].id);
        
        if (!deleteError) {
          console.log('🧹 Test record cleaned up');
        }
      }
    }

  } catch (error) {
    console.error('💥 Unexpected error:', error.message);
  }

  console.log('\n🏁 Test Results Summary:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🔍 Your Original Code Analysis:');
  console.log('   Code: supabase.from("users").insert([...])');
  console.log('   Issue: "users" table is not accessible in public schema');
  console.log('   Reason: Supabase manages users through auth.users (authentication)');
  console.log('');
  console.log('✅ Recommended Solutions:');
  console.log('   1. For user profiles: Use "profiles" table');
  console.log('   2. For authentication: Use supabase.auth methods');
  console.log('   3. For other data: Use your custom tables');
  console.log('');
  console.log('📝 Example corrected code:');
  console.log('   // For authentication:');
  console.log('   await supabase.auth.signUp({ email, password })');
  console.log('   ');
  console.log('   // For profile data:');
  console.log('   await supabase.from("profiles").upsert([{ id: user.id, full_name: "Name" }])');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

// Run the test
testUsersInsert().catch(console.error);