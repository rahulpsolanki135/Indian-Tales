// Test Supabase insert operation
import { supabase } from './src/integrations/supabase/client.ts';

async function testUsersInsert() {
  console.log('🧪 Testing Supabase Users Insert Operation...\n');

  try {
    // Test 1: Try inserting into 'users' table (this will likely fail as expected)
    console.log('📝 Test 1: Attempting to insert into "users" table...');
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert([{ name: 'John Doe', email: 'john@example.com' }]);
    
    if (userError) {
      console.log('❌ Expected error - users table not accessible:', userError.message);
      console.log('   This is normal - Supabase auth.users is managed by authentication.\n');
    } else {
      console.log('✅ Unexpected success:', userData);
    }

    // Test 2: Try inserting into 'profiles' table (the correct approach)
    console.log('📝 Test 2: Attempting to insert into "profiles" table...');
    
    // First, let's check if we have an authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.log('⚠️  No authenticated user found. Creating anonymous profile test...');
      
      // Generate a UUID for testing (in real app, this would come from auth.users)
      const testUserId = '00000000-0000-0000-0000-000000000001';
      
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .insert([{ 
          id: testUserId, // This would normally be the auth.users.id
          full_name: 'John Doe', 
          email: 'john@example.com',
          bio: 'Test user profile'
        }]);
      
      if (profileError) {
        console.log('❌ Profile insert error:', profileError.message);
        console.log('   This might be due to foreign key constraint (user must exist in auth.users)');
      } else {
        console.log('✅ Profile inserted successfully:', profileData);
      }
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
    } else {
      console.log('✅ Heritage site inserted successfully:', heritageData);
      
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

  } catch (error) {
    console.error('💥 Unexpected error:', error);
  }

  console.log('\n🏁 Test completed!');
}

// Run the test
testUsersInsert().catch(console.error);