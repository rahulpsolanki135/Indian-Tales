// Test Supabase insert operation - CommonJS version
const { createClient } = require('@supabase/supabase-js');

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
    // Test 1: Try inserting into 'users' table (this will likely fail as expected)
    console.log('📝 Test 1: Attempting to insert into "users" table...');
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert([{ name: 'John Doe', email: 'john@example.com' }]);
    
    if (userError) {
      console.log('❌ Expected error - users table not accessible:');
      console.log('   Error:', userError.message);
      console.log('   Code:', userError.code);
      console.log('   This is normal - Supabase auth.users is managed by authentication.\n');
    } else {
      console.log('✅ Unexpected success:', userData);
    }

    // Test 2: Try inserting into 'profiles' table (the correct approach)
    console.log('📝 Test 2: Attempting to insert into "profiles" table...');
    
    // First, let's check if we have an authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.log('⚠️  No authenticated user found.');
      console.log('   To insert into profiles, you need to be authenticated or have a valid user ID from auth.users');
      console.log('   In a real app, users are created through supabase.auth.signUp()');
    } else {
      console.log('✅ Authenticated user found:', user.email);
      
      // Insert/update profile for authenticated user
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .upsert([{ 
          id: user.id,
          full_name: 'John Doe', 
          email: user.email,
          bio: 'Updated test user profile'
        }]);
      
      if (profileError) {
        console.log('❌ Profile upsert error:', profileError.message);
      } else {
        console.log('✅ Profile upserted successfully:', profileData);
      }
    }

    // Test 3: Show available tables
    console.log('\n📋 Available tables in your database:');
    const tables = ['profiles', 'blog_posts', 'heritage_sites', 'festivals', 'comments', 'likes'];
    console.log('   -', tables.join('\n   - '));

    // Test 4: Test a simple insert into a public table
    console.log('\n📝 Test 4: Testing insert into "heritage_sites" table...');
    const { data: heritageData, error: heritageError } = await supabase
      .from('heritage_sites')
      .insert([{
        name: 'Test Heritage Site',
        description: 'A test heritage site for insert operation',
        location: 'Test Location',
        state: 'Test State',
        city: 'Test City',
        category: 'monument'
      }])
      .select();

    if (heritageError) {
      console.log('❌ Heritage site insert error:', heritageError.message);
      console.log('   Details:', heritageError);
    } else {
      console.log('✅ Heritage site inserted successfully!');
      console.log('   Data:', JSON.stringify(heritageData, null, 2));
      
      // Clean up - delete the test record
      if (heritageData && heritageData.length > 0) {
        const { error: deleteError } = await supabase
          .from('heritage_sites')
          .delete()
          .eq('id', heritageData[0].id);
        
        if (!deleteError) {
          console.log('🧹 Test record cleaned up successfully');
        }
      }
    }

    // Test 5: Connection test
    console.log('\n📝 Test 5: Basic connection test...');
    const { data: testData, error: testError } = await supabase
      .from('heritage_sites')
      .select('id, name')
      .limit(1);

    if (testError) {
      console.log('❌ Connection test failed:', testError.message);
    } else {
      console.log('✅ Connection test successful! Database is accessible.');
      if (testData && testData.length > 0) {
        console.log('   Sample data:', testData[0]);
      } else {
        console.log('   No data found in heritage_sites table');
      }
    }

  } catch (error) {
    console.error('💥 Unexpected error:', error);
  }

  console.log('\n🏁 Test completed!');
  console.log('\n💡 Summary:');
  console.log('   • The "users" table you tried to access is auth.users (authentication managed)');
  console.log('   • Use "profiles" table for user profile data');
  console.log('   • Other tables like "heritage_sites" work for direct inserts');
  console.log('   • For user management, use supabase.auth.signUp() and supabase.auth.signIn()');
}

// Run the test
testUsersInsert().catch(console.error);