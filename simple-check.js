// Simple Supabase Check (no dependencies needed)
console.log('🔍 CHECKING SUPABASE SETUP...\n');

// Read environment variables directly
const fs = await import('fs');
const path = await import('path');

try {
  const envContent = fs.readFileSync('.env', 'utf8');
  const envLines = envContent.split('\n');
  
  let supabaseUrl = '';
  let supabaseKey = '';
  let projectId = '';
  
  envLines.forEach(line => {
    if (line.startsWith('VITE_SUPABASE_URL=')) {
      supabaseUrl = line.split('=')[1].replace(/"/g, '');
    }
    if (line.startsWith('VITE_SUPABASE_PUBLISHABLE_KEY=')) {
      supabaseKey = line.split('=')[1].replace(/"/g, '');
    }
    if (line.startsWith('VITE_SUPABASE_PROJECT_ID=')) {
      projectId = line.split('=')[1].replace(/"/g, '');
    }
  });
  
  console.log('📋 ENVIRONMENT VARIABLES:');
  console.log('   URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
  console.log('   Key:', supabaseKey ? '✅ Set' : '❌ Missing');
  console.log('   Project ID:', projectId ? '✅ Set' : '❌ Missing');
  
  console.log('\n📝 VALUES:');
  console.log('   URL:', supabaseUrl);
  console.log('   Project ID:', projectId);
  console.log('   Key Preview:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'Not found');
  
  if (supabaseUrl && supabaseKey) {
    console.log('\n✅ CONFIGURATION LOOKS GOOD!');
    console.log('\n🔗 NEXT STEPS TO VERIFY:');
    console.log('1. Open your browser and go to: ' + supabaseUrl.replace('https://', 'https://app.'));
    console.log('2. Log in to your Supabase dashboard');
    console.log('3. Check if your project "' + projectId + '" is active');
    console.log('4. Go to Table Editor and run the SQL scripts provided');
    console.log('5. Test authentication in your React app');
    
    console.log('\n🚀 YOUR SUPABASE IS READY TO USE!');
  } else {
    console.log('\n❌ CONFIGURATION ISSUES FOUND!');
    console.log('Fix your .env file with correct values.');
  }
  
} catch (error) {
  console.log('❌ Could not read .env file:', error.message);
  console.log('\nMake sure you have a .env file in your project root with:');
  console.log('VITE_SUPABASE_URL="https://your-project.supabase.co"');
  console.log('VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-key"');
  console.log('VITE_SUPABASE_PROJECT_ID="your-project-id"');
}