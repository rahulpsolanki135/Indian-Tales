-- Row Level Security Policies for Indian Tales (FIXED VERSION)
-- Run this AFTER creating the tables - handles existing policies

-- Enable RLS on all tables (safe to re-run)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.festivals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist, then recreate (prevents errors)
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- Profiles policies
CREATE POLICY "Users can view all profiles" 
    ON public.profiles FOR SELECT 
    USING (true);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE 
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT 
    WITH CHECK (auth.uid() = id);

-- Drop existing heritage sites policies if they exist
DROP POLICY IF EXISTS "Anyone can view published heritage sites" ON public.heritage_sites;
DROP POLICY IF EXISTS "Authenticated users can insert heritage sites" ON public.heritage_sites;
DROP POLICY IF EXISTS "Users can update own heritage sites" ON public.heritage_sites;
DROP POLICY IF EXISTS "Users can delete own heritage sites" ON public.heritage_sites;

-- Heritage sites policies
CREATE POLICY "Anyone can view published heritage sites" 
    ON public.heritage_sites FOR SELECT 
    USING (true);

CREATE POLICY "Authenticated users can insert heritage sites" 
    ON public.heritage_sites FOR INSERT 
    WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update own heritage sites" 
    ON public.heritage_sites FOR UPDATE 
    USING (auth.uid() = created_by);

CREATE POLICY "Users can delete own heritage sites" 
    ON public.heritage_sites FOR DELETE 
    USING (auth.uid() = created_by);

-- Drop existing blog posts policies if they exist
DROP POLICY IF EXISTS "Anyone can view published blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authenticated users can insert blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authors can update own blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authors can delete own blog posts" ON public.blog_posts;

-- Blog posts policies
CREATE POLICY "Anyone can view published blog posts" 
    ON public.blog_posts FOR SELECT 
    USING (published = true OR auth.uid() = author_id);

CREATE POLICY "Authenticated users can insert blog posts" 
    ON public.blog_posts FOR INSERT 
    WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = author_id);

CREATE POLICY "Authors can update own blog posts" 
    ON public.blog_posts FOR UPDATE 
    USING (auth.uid() = author_id);

CREATE POLICY "Authors can delete own blog posts" 
    ON public.blog_posts FOR DELETE 
    USING (auth.uid() = author_id);

-- Drop existing festivals policies if they exist
DROP POLICY IF EXISTS "Anyone can view festivals" ON public.festivals;
DROP POLICY IF EXISTS "Authenticated users can insert festivals" ON public.festivals;
DROP POLICY IF EXISTS "Users can update own festivals" ON public.festivals;

-- Festivals policies
CREATE POLICY "Anyone can view festivals" 
    ON public.festivals FOR SELECT 
    USING (true);

CREATE POLICY "Authenticated users can insert festivals" 
    ON public.festivals FOR INSERT 
    WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update own festivals" 
    ON public.festivals FOR UPDATE 
    USING (auth.uid() = created_by);

-- Drop existing comments policies if they exist
DROP POLICY IF EXISTS "Anyone can view approved comments" ON public.comments;
DROP POLICY IF EXISTS "Authenticated users can insert comments" ON public.comments;
DROP POLICY IF EXISTS "Users can update own comments" ON public.comments;
DROP POLICY IF EXISTS "Users can delete own comments" ON public.comments;

-- Comments policies
CREATE POLICY "Anyone can view approved comments" 
    ON public.comments FOR SELECT 
    USING (approved = true OR auth.uid() = author_id);

CREATE POLICY "Authenticated users can insert comments" 
    ON public.comments FOR INSERT 
    WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = author_id);

CREATE POLICY "Users can update own comments" 
    ON public.comments FOR UPDATE 
    USING (auth.uid() = author_id);

CREATE POLICY "Users can delete own comments" 
    ON public.comments FOR DELETE 
    USING (auth.uid() = author_id);

-- Drop existing likes policies if they exist
DROP POLICY IF EXISTS "Users can view all likes" ON public.likes;
DROP POLICY IF EXISTS "Users can insert own likes" ON public.likes;
DROP POLICY IF EXISTS "Users can delete own likes" ON public.likes;

-- Likes policies
CREATE POLICY "Users can view all likes" 
    ON public.likes FOR SELECT 
    USING (true);

CREATE POLICY "Users can insert own likes" 
    ON public.likes FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own likes" 
    ON public.likes FOR DELETE 
    USING (auth.uid() = user_id);

-- Grant access to authenticated users (safe to re-run)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;