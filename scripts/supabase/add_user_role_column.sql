-- Add role column to profiles table
-- Run this in your Supabase SQL Editor

-- Step 1: Add the role column
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'tourist' CHECK (role IN ('tourist', 'volunteer'));

-- Step 2: Update existing users who have volunteer-related bio to be volunteers
UPDATE public.profiles 
SET role = 'volunteer' 
WHERE bio ILIKE '%heritage%' 
   OR bio ILIKE '%volunteer%' 
   OR bio ILIKE '%guardian%'
   OR bio ILIKE '%expert%'
   OR bio ILIKE '%specialist%'
   OR bio ILIKE '%Heritage%'
   OR bio ILIKE '%Volunteer%'
   OR bio ILIKE '%Guardian%';

-- Replace 'your-email@example.com' with your actual email
UPDATE public.profiles 
SET role = 'volunteer' 
WHERE email = 'parthathu5@gmail.com';

-- Step 3: Set default role for users without role
UPDATE public.profiles 
SET role = 'tourist' 
WHERE role IS NULL;

-- Step 4: Add index for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Step 5: Verify the changes
SELECT id, full_name, role, bio 
FROM public.profiles 
ORDER BY created_at DESC 
LIMIT 10;