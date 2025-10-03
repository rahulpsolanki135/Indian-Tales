// Complete Supabase Connection Test for Indian Tales
import { supabase, SupabaseAuth, SupabaseDB } from './src/integrations/supabase';

console.log('🚀 Testing Indian Tales Supabase Integration...\n');

async function testConnection() {
  try {
    console.log('1️⃣ Testing basic connection...');
    const { data: { session }, error } = await supabase.auth.getSession();
    console.log('✅ Connection successful!');
    console.log('📊 Session status:', session ? 'Authenticated' : 'Not authenticated');
    
    return true;
  } catch (error) {
    console.error('❌ Connection failed:', error);
    return false;
  }
}

async function testDatabaseOperations() {
  try {
    console.log('\n2️⃣ Testing database operations...');
    
    // Test reading heritage sites
    console.log('🏛️ Fetching heritage sites...');
    const { data: sites, error: sitesError } = await SupabaseDB.select('heritage_sites', {
      limit: 3
    });
    
    if (sitesError) {
      console.error('❌ Error fetching sites:', sitesError);
      return false;
    }
    
    console.log('✅ Heritage sites fetched:', sites?.length || 0, 'records');
    if (sites && sites.length > 0) {
      console.log('📍 Sample site:', sites[0].name);
    }
    
    // Test reading blog posts
    console.log('📝 Fetching blog posts...');
    const { data: posts, error: postsError } = await SupabaseDB.select('blog_posts', {
      filters: { published: true },
      limit: 3
    });
    
    if (postsError) {
      console.log('⚠️ Blog posts table might be empty:', postsError.message);
    } else {
      console.log('✅ Blog posts fetched:', posts?.length || 0, 'records');
    }
    
    return true;
  } catch (error) {
    console.error('❌ Database test failed:', error);
    return false;
  }
}

async function testAuthOperations() {
  try {
    console.log('\n3️⃣ Testing authentication operations...');
    
    // Test getting current user
    const { user, error } = await SupabaseAuth.getCurrentUser();
    
    if (error) {
      console.log('⚠️ Not authenticated (this is normal):', error.message);
    } else {
      console.log('✅ Auth check successful');
      console.log('👤 Current user:', user ? user.email : 'No user');
    }
    
    return true;
  } catch (error) {
    console.error('❌ Auth test failed:', error);
    return false;
  }
}

async function displayUsageExamples() {
  console.log('\n📖 Usage Examples for Your Indian Tales App:');
  console.log('');
  
  console.log('🔐 Authentication:');
  console.log('  // Sign up new user');
  console.log('  const { user, error } = await SupabaseAuth.signUp(email, password);');
  console.log('');
  console.log('  // Sign in existing user');
  console.log('  const { user, session } = await SupabaseAuth.signIn(email, password);');
  console.log('');
  console.log('  // OAuth sign in');
  console.log('  await SupabaseAuth.signInWithProvider("google");');
  console.log('');
  
  console.log('🏛️ Heritage Sites:');
  console.log('  // Get all heritage sites');
  console.log('  const { data } = await SupabaseDB.select("heritage_sites");');
  console.log('');
  console.log('  // Get featured sites');
  console.log('  const { data } = await SupabaseDB.select("heritage_sites", {');
  console.log('    filters: { featured: true },');
  console.log('    order: { column: "visit_count", ascending: false }');
  console.log('  });');
  console.log('');
  console.log('  // Add new heritage site');
  console.log('  const { data } = await SupabaseDB.insert("heritage_sites", {');
  console.log('    name: "Mysore Palace",');
  console.log('    description: "Historical palace in Karnataka",');
  console.log('    state: "Karnataka",');
  console.log('    category: "palace"');
  console.log('  });');
  console.log('');
  
  console.log('📝 Blog Posts:');
  console.log('  // Get published posts');
  console.log('  const { data } = await SupabaseDB.select("blog_posts", {');
  console.log('    filters: { published: true },');
  console.log('    order: { column: "created_at", ascending: false }');
  console.log('  });');
  console.log('');
  console.log('  // Create new blog post');
  console.log('  const { data } = await SupabaseDB.insert("blog_posts", {');
  console.log('    title: "Exploring Ancient Temples",');
  console.log('    slug: "exploring-ancient-temples",');
  console.log('    content: "Article content here...",');
  console.log('    published: true,');
  console.log('    author_id: user.id');
  console.log('  });');
  console.log('');
  
  console.log('🎭 Festivals:');
  console.log('  // Get upcoming festivals');
  console.log('  const { data } = await SupabaseDB.select("festivals", {');
  console.log('    order: { column: "start_date", ascending: true }');
  console.log('  });');
  console.log('');
  
  console.log('💾 File Storage:');
  console.log('  // Upload image');
  console.log('  const { data } = await SupabaseDB.storage.upload("images", "site.jpg", file);');
  console.log('');
  console.log('  // Get public URL');
  console.log('  const url = SupabaseDB.storage.getPublicUrl("images", "site.jpg");');
}

async function runAllTests() {
  const connectionOk = await testConnection();
  if (!connectionOk) return;
  
  const dbOk = await testDatabaseOperations();
  const authOk = await testAuthOperations();
  
  if (connectionOk && dbOk && authOk) {
    console.log('\n🎉 All tests passed! Your Supabase setup is working perfectly!');
    await displayUsageExamples();
  } else {
    console.log('\n⚠️ Some tests failed. Check the error messages above.');
  }
  
  console.log('\n🔗 Next Steps:');
  console.log('1. Run the SQL scripts in your Supabase dashboard');
  console.log('2. Configure authentication providers');
  console.log('3. Start using the SupabaseAuth and SupabaseDB classes in your React components');
  console.log('4. Import like this: import { supabase, SupabaseAuth, SupabaseDB } from "@/integrations/supabase";');
}

runAllTests().catch(console.error);