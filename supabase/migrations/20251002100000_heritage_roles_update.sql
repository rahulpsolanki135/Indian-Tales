-- Update app_role enum to use heritage-specific roles
-- First, we need to add the new values to the enum
ALTER TYPE public.app_role ADD VALUE 'tourist';
ALTER TYPE public.app_role ADD VALUE 'volunteer';

-- Update any existing 'client' roles to 'tourist' and 'owner' roles to 'volunteer'
UPDATE public.user_roles SET role = 'tourist' WHERE role = 'client';
UPDATE public.user_roles SET role = 'volunteer' WHERE role = 'owner';

-- Create a new enum with only the heritage roles
CREATE TYPE public.heritage_role AS ENUM ('tourist', 'volunteer');

-- Update the user_roles table to use the new enum
ALTER TABLE public.user_roles 
ALTER COLUMN role TYPE heritage_role 
USING role::text::heritage_role;

-- Drop the old enum
DROP TYPE public.app_role;

-- Rename the new enum to app_role for consistency
ALTER TYPE public.heritage_role RENAME TO app_role;

-- Update function signatures to work with new roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
  LIMIT 1
$$;

-- Add heritage-specific fields to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS interests TEXT[],
ADD COLUMN IF NOT EXISTS specialization TEXT,
ADD COLUMN IF NOT EXISTS experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'expert'));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_location ON public.profiles(location);