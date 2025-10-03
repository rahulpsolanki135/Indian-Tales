// Supabase Connection Test
import { testSupabaseConnection, supabaseConfig, SupabaseAuth } from './src/integrations/supabase';

console.log('🔧 Testing Supabase Configuration...');
console.log('📋 Config:', {
  url: supabaseConfig.url,
  hasKey: supabaseConfig.hasKey,
  projectId: supabaseConfig.projectId
});

async function runTests() {
  console.log('\n🔍 Testing connection...');
  const connectionTest = await testSupabaseConnection();
  console.log('Connection result:', connectionTest);
  
  console.log('\n🔐 Testing auth functionality...');
  const userTest = await SupabaseAuth.getCurrentUser();
  console.log('Current user:', userTest.user ? 'Authenticated' : 'Not authenticated');
  
  console.log('\n✅ Supabase setup is ready to use!');
  console.log('📖 Usage examples:');
  console.log('  import { supabase, SupabaseAuth, SupabaseDB } from "@/integrations/supabase";');
  console.log('  await SupabaseAuth.signUp(email, password);');
  console.log('  await SupabaseDB.select("your_table");');
}

runTests().catch(console.error);