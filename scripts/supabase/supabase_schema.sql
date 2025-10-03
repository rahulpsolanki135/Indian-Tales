-- Indian Tales Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    email TEXT,
    location TEXT,
    interests TEXT[] DEFAULT '{}',
    bio TEXT,
    
    PRIMARY KEY (id)
);

-- Create heritage_sites table
CREATE TABLE IF NOT EXISTS public.heritage_sites (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    location TEXT,
    state TEXT,
    city TEXT,
    category TEXT CHECK (category IN ('temple', 'fort', 'palace', 'monument', 'museum', 'archaeological_site', 'natural_site')),
    image_url TEXT,
    gallery_images TEXT[] DEFAULT '{}',
    featured BOOLEAN DEFAULT false,
    visit_count INTEGER DEFAULT 0,
    rating NUMERIC(3,2) DEFAULT 0,
    created_by UUID REFERENCES auth.users(id),
    
    CONSTRAINT valid_rating CHECK (rating >= 0 AND rating <= 5)
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT,
    excerpt TEXT,
    featured_image TEXT,
    published BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    author_id UUID REFERENCES auth.users(id),
    tags TEXT[] DEFAULT '{}',
    
    CONSTRAINT valid_slug CHECK (slug ~ '^[a-z0-9-]+$')
);

-- Create festivals table
CREATE TABLE IF NOT EXISTS public.festivals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    state TEXT,
    region TEXT,
    start_date DATE,
    end_date DATE,
    image_url TEXT,
    featured BOOLEAN DEFAULT false,
    created_by UUID REFERENCES auth.users(id)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS public.comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    content TEXT NOT NULL,
    author_id UUID REFERENCES auth.users(id),
    post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    approved BOOLEAN DEFAULT false
);

-- Create likes table
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
    heritage_site_id UUID REFERENCES heritage_sites(id) ON DELETE CASCADE,
    
    -- Ensure a user can only like once per item
    UNIQUE(user_id, post_id),
    UNIQUE(user_id, heritage_site_id),
    
    -- Ensure only one of post_id or heritage_site_id is set
    CONSTRAINT check_like_target CHECK (
        (post_id IS NOT NULL AND heritage_site_id IS NULL) OR
        (post_id IS NULL AND heritage_site_id IS NOT NULL)
    )
);

-- Create function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers to all tables
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.heritage_sites FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.blog_posts FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.festivals FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.comments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Add some sample data
INSERT INTO public.heritage_sites (name, description, location, state, city, category, featured) VALUES
('Red Fort', 'Historic fortified palace of the Mughal emperors', 'Delhi', 'Delhi', 'New Delhi', 'fort', true),
('Taj Mahal', 'Ivory-white marble mausoleum on the right bank of the river Yamuna', 'Agra', 'Uttar Pradesh', 'Agra', 'monument', true),
('Varanasi Ghats', 'Series of steps leading down to the River Ganges', 'Varanasi', 'Uttar Pradesh', 'Varanasi', 'archaeological_site', true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_heritage_sites_state ON public.heritage_sites(state);
CREATE INDEX IF NOT EXISTS idx_heritage_sites_category ON public.heritage_sites(category);
CREATE INDEX IF NOT EXISTS idx_heritage_sites_featured ON public.heritage_sites(featured);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON public.blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON public.blog_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_comments_post ON public.comments(post_id);
CREATE INDEX IF NOT EXISTS idx_likes_user ON public.likes(user_id);