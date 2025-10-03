-- Manual schema update for heritage roles
-- Run this SQL in your Supabase SQL Editor

-- Step 1: Add new enum values first
DO $$ 
BEGIN
    -- Add new enum values if they don't exist
    IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'tourist' AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'app_role')) THEN
        ALTER TYPE public.app_role ADD VALUE 'tourist';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'volunteer' AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'app_role')) THEN
        ALTER TYPE public.app_role ADD VALUE 'volunteer';
    END IF;
END $$;

-- Step 2: Update existing data
UPDATE public.user_roles SET role = 'tourist' WHERE role = 'client';
UPDATE public.user_roles SET role = 'volunteer' WHERE role = 'owner';

-- Step 3: Add new columns to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS interests TEXT[],
ADD COLUMN IF NOT EXISTS specialization TEXT,
ADD COLUMN IF NOT EXISTS experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'expert'));

-- Step 4: Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_location ON public.profiles(location);

-- Step 5: Update RLS policies if needed (they should still work with new enum values)

-- Verify the changes
SELECT 'Schema update completed successfully' as message;