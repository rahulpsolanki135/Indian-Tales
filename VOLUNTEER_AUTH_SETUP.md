# Volunteer Authentication Fix - Setup Instructions

## Current Status
Your volunteer dashboard has been created, but the authentication system needs a database update to properly recognize volunteer users.

## Steps to Fix:

### 1. Database Update (Required)
1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `add_user_role_column.sql` 
4. Run the SQL script

This will:
- Add a `role` column to the profiles table
- Update existing users with volunteer-related bios to have the 'volunteer' role
- Set default role for other users as 'tourist'

### 2. Test the Authentication
1. Open your website at `http://localhost:8081/`
2. You should see an "Authentication Status" card at the top showing your login status
3. If you're logged in, it will show your current role

### 3. Test Volunteer Features
1. Sign up as a new user and select "Volunteer" (Heritage Guardian) during registration
2. OR if you have an existing account, the SQL script should have updated your role based on your bio
3. After logging in as a volunteer, you should see:
   - "Heritage Guardian" label in the navigation
   - "Dashboard" button in the navigation
   - Access to the volunteer dashboard at `/volunteer-dashboard`

### 4. What's Working Now
- ✅ Volunteer dashboard with all sections (Overview, Contributions, Heritage Sites, Community, Events, Learning Resources)
- ✅ Navigation shows different content for volunteers vs tourists
- ✅ Dashboard button appears for volunteers
- ✅ Authentication status is properly tracked

### 5. Next Steps
After the database update, the authentication should work properly. The system will:
- Recognize volunteer users and show appropriate UI elements
- Display the volunteer dashboard button
- Allow access to volunteer-specific features

### 6. Remove Test Component
Once everything is working, we can remove the AuthStatus component from the home page.

## Issues to Watch For
- If you still don't see the volunteer features after the database update, check the browser console for any errors
- Make sure your profile has the correct role set in the database
- Clear your browser cache if needed