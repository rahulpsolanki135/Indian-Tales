-- Sample Data for Indian Tales Database
-- Run this AFTER creating tables and setting up security

-- Clear existing sample data to avoid duplicates
DELETE FROM public.heritage_sites WHERE name IN ('Red Fort', 'Taj Mahal', 'Varanasi Ghats');

-- Insert more heritage sites
INSERT INTO public.heritage_sites (name, description, location, state, city, category, featured, visit_count, rating) VALUES
('Hampi', 'Ruins of the Vijayanagara Empire', 'Hampi', 'Karnataka', 'Hampi', 'archaeological_site', true, 25000, 4.7),
('Khajuraho Temples', 'Group of Hindu and Jain temples', 'Khajuraho', 'Madhya Pradesh', 'Khajuraho', 'temple', true, 15000, 4.5),
('Ajanta Caves', 'Rock-cut Buddhist cave monuments', 'Aurangabad', 'Maharashtra', 'Aurangabad', 'archaeological_site', true, 20000, 4.8),
('Ellora Caves', 'Rock-cut caves representing Hindu, Buddhist and Jain monuments', 'Aurangabad', 'Maharashtra', 'Aurangabad', 'archaeological_site', true, 18000, 4.6),
('Mysore Palace', 'Historical palace and royal residence', 'Mysore', 'Karnataka', 'Mysore', 'palace', true, 30000, 4.4),
('Golden Temple', 'Most significant spiritual site of Sikhism', 'Amritsar', 'Punjab', 'Amritsar', 'temple', true, 100000, 4.9),
('Konark Sun Temple', 'Sun temple built in the 13th century', 'Konark', 'Odisha', 'Konark', 'temple', true, 12000, 4.3),
('Meenakshi Temple', 'Historic Hindu temple dedicated to Meenakshi', 'Madurai', 'Tamil Nadu', 'Madurai', 'temple', false, 40000, 4.6),
('Charminar', 'Monument and mosque built in 1591', 'Hyderabad', 'Telangana', 'Hyderabad', 'monument', false, 35000, 4.2),
('Gateway of India', 'Arch monument built in the 20th century', 'Mumbai', 'Maharashtra', 'Mumbai', 'monument', false, 45000, 4.1);

-- Clear existing festivals to avoid duplicates
DELETE FROM public.festivals;

-- Insert festival data
INSERT INTO public.festivals (name, description, state, region, start_date, end_date, featured) VALUES
('Diwali', 'Festival of lights celebrated across India', 'All India', 'National', '2024-11-01', '2024-11-05', true),
('Holi', 'Festival of colors marking the arrival of spring', 'All India', 'National', '2024-03-08', '2024-03-09', true),
('Durga Puja', 'Major festival celebrating goddess Durga', 'West Bengal', 'Eastern', '2024-10-09', '2024-10-13', true),
('Ganesh Chaturthi', 'Festival celebrating Lord Ganesha', 'Maharashtra', 'Western', '2024-09-07', '2024-09-17', true),
('Onam', 'Harvest festival of Kerala', 'Kerala', 'Southern', '2024-09-06', '2024-09-16', true),
('Pushkar Fair', 'Annual camel and livestock fair', 'Rajasthan', 'Western', '2024-11-11', '2024-11-19', false),
('Kumbh Mela', 'Mass Hindu pilgrimage and festival', 'Uttar Pradesh', 'Northern', '2024-01-15', '2024-02-26', true),
('Hornbill Festival', 'Festival showcasing Naga culture', 'Nagaland', 'North Eastern', '2024-12-01', '2024-12-10', false),
('Karva Chauth', 'Festival observed by married Hindu women', 'North India', 'Northern', '2024-11-01', '2024-11-01', false),
('Baisakhi', 'Sikh festival marking the new year', 'Punjab', 'Northern', '2024-04-13', '2024-04-14', false);

-- Insert blog post samples (you'll need to be authenticated to run these)
-- These are templates - uncomment and modify as needed

/*
INSERT INTO public.blog_posts (title, slug, content, excerpt, published, tags) VALUES
('Exploring the Magnificent Taj Mahal', 'exploring-magnificent-taj-mahal', 
 'The Taj Mahal stands as one of the most beautiful monuments in the world...', 
 'A comprehensive guide to visiting the iconic Taj Mahal in Agra', 
 true, 
 ARRAY['taj-mahal', 'agra', 'mughal-architecture', 'unesco-heritage']),

('Hidden Gems of Hampi', 'hidden-gems-hampi',
 'Hampi, the ancient capital of the Vijayanagara Empire, holds secrets...', 
 'Discover the lesser-known attractions in the ruins of Hampi', 
 true, 
 ARRAY['hampi', 'karnataka', 'vijayanagara', 'archaeology']),

('Festivals of India: A Cultural Journey', 'festivals-india-cultural-journey',
 'India''s festivals reflect the rich cultural diversity of the nation...', 
 'An exploration of India''s major festivals and their significance', 
 true, 
 ARRAY['festivals', 'culture', 'traditions', 'celebration']);
*/

-- Create some categories for better organization
INSERT INTO public.heritage_sites (name, description, location, state, city, category, featured) VALUES
-- UNESCO World Heritage Sites
('Fatehpur Sikri', 'Mughal architectural marvel', 'Agra', 'Uttar Pradesh', 'Agra', 'archaeological_site', true),
('Kaziranga National Park', 'Famous for one-horned rhinoceros', 'Golaghat', 'Assam', 'Golaghat', 'natural_site', false),
('Western Ghats', 'Mountain range with exceptional biodiversity', 'Multiple States', 'Kerala', 'Various', 'natural_site', true),

-- Forts
('Mehrangarh Fort', 'One of the largest forts in India', 'Jodhpur', 'Rajasthan', 'Jodhpur', 'fort', false),
('Amber Fort', 'Artistic Hindu style elements', 'Jaipur', 'Rajasthan', 'Jaipur', 'fort', true),
('Golconda Fort', 'Ruined city of Golkonda', 'Hyderabad', 'Telangana', 'Hyderabad', 'fort', false),

-- Museums  
('Indian Museum', 'Oldest and largest museum in India', 'Kolkata', 'West Bengal', 'Kolkata', 'museum', false),
('National Museum', 'Premier museum of India', 'New Delhi', 'Delhi', 'New Delhi', 'museum', false),
('Prince of Wales Museum', 'Main museum in Mumbai', 'Mumbai', 'Maharashtra', 'Mumbai', 'museum', false);

-- Update some existing records with gallery images
UPDATE public.heritage_sites 
SET gallery_images = ARRAY['taj1.jpg', 'taj2.jpg', 'taj3.jpg', 'taj4.jpg']
WHERE name = 'Taj Mahal';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['redfort1.jpg', 'redfort2.jpg', 'redfort3.jpg']
WHERE name = 'Red Fort';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['varanasi1.jpg', 'varanasi2.jpg', 'varanasi3.jpg', 'varanasi4.jpg']
WHERE name = 'Varanasi Ghats';