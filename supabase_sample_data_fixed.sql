-- Sample Data for Indian Tales Database (SAFE VERSION)
-- Run this AFTER creating tables and setting up security
-- This version avoids duplicate data and handles conflicts

-- First, clear any existing sample data to avoid duplicates
DELETE FROM public.heritage_sites WHERE name IN ('Red Fort', 'Taj Mahal', 'Varanasi Ghats');

-- Insert heritage sites (including the original 3 plus new ones)
INSERT INTO public.heritage_sites (name, description, location, state, city, category, featured, visit_count, rating) VALUES
('Red Fort', 'Historic fortified palace of the Mughal emperors', 'Delhi', 'Delhi', 'New Delhi', 'fort', true, 50000, 4.5),
('Taj Mahal', 'Ivory-white marble mausoleum on the right bank of the river Yamuna', 'Agra', 'Uttar Pradesh', 'Agra', 'monument', true, 80000, 4.9),
('Varanasi Ghats', 'Series of steps leading down to the River Ganges', 'Varanasi', 'Uttar Pradesh', 'Varanasi', 'archaeological_site', true, 60000, 4.7),
('Hampi', 'Ruins of the Vijayanagara Empire', 'Hampi', 'Karnataka', 'Hampi', 'archaeological_site', true, 25000, 4.7),
('Khajuraho Temples', 'Group of Hindu and Jain temples', 'Khajuraho', 'Madhya Pradesh', 'Khajuraho', 'temple', true, 15000, 4.5),
('Ajanta Caves', 'Rock-cut Buddhist cave monuments', 'Aurangabad', 'Maharashtra', 'Aurangabad', 'archaeological_site', true, 20000, 4.8),
('Ellora Caves', 'Rock-cut caves representing Hindu, Buddhist and Jain monuments', 'Aurangabad', 'Maharashtra', 'Aurangabad', 'archaeological_site', true, 18000, 4.6),
('Mysore Palace', 'Historical palace and royal residence', 'Mysore', 'Karnataka', 'Mysore', 'palace', true, 30000, 4.4),
('Golden Temple', 'Most significant spiritual site of Sikhism', 'Amritsar', 'Punjab', 'Amritsar', 'temple', true, 100000, 4.9),
('Konark Sun Temple', 'Sun temple built in the 13th century', 'Konark', 'Odisha', 'Konark', 'temple', true, 12000, 4.3),
('Meenakshi Temple', 'Historic Hindu temple dedicated to Meenakshi', 'Madurai', 'Tamil Nadu', 'Madurai', 'temple', false, 40000, 4.6),
('Charminar', 'Monument and mosque built in 1591', 'Hyderabad', 'Telangana', 'Hyderabad', 'monument', false, 35000, 4.2),
('Gateway of India', 'Arch monument built in the 20th century', 'Mumbai', 'Maharashtra', 'Mumbai', 'monument', false, 45000, 4.1),
('Fatehpur Sikri', 'Mughal architectural marvel', 'Agra', 'Uttar Pradesh', 'Agra', 'archaeological_site', true, 22000, 4.4),
('Kaziranga National Park', 'Famous for one-horned rhinoceros', 'Golaghat', 'Assam', 'Golaghat', 'natural_site', false, 18000, 4.6),
('Western Ghats', 'Mountain range with exceptional biodiversity', 'Multiple States', 'Kerala', 'Various', 'natural_site', true, 5000, 4.8),
('Mehrangarh Fort', 'One of the largest forts in India', 'Jodhpur', 'Rajasthan', 'Jodhpur', 'fort', false, 28000, 4.5),
('Amber Fort', 'Artistic Hindu style elements', 'Jaipur', 'Rajasthan', 'Jaipur', 'fort', true, 32000, 4.3),
('Golconda Fort', 'Ruined city of Golkonda', 'Hyderabad', 'Telangana', 'Hyderabad', 'fort', false, 15000, 4.2),
('Indian Museum', 'Oldest and largest museum in India', 'Kolkata', 'West Bengal', 'Kolkata', 'museum', false, 12000, 4.1);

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

-- Update heritage sites with gallery images
UPDATE public.heritage_sites 
SET gallery_images = ARRAY['taj1.jpg', 'taj2.jpg', 'taj3.jpg', 'taj4.jpg']
WHERE name = 'Taj Mahal';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['redfort1.jpg', 'redfort2.jpg', 'redfort3.jpg']
WHERE name = 'Red Fort';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['varanasi1.jpg', 'varanasi2.jpg', 'varanasi3.jpg', 'varanasi4.jpg']
WHERE name = 'Varanasi Ghats';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['hampi1.jpg', 'hampi2.jpg', 'hampi3.jpg']
WHERE name = 'Hampi';

UPDATE public.heritage_sites 
SET gallery_images = ARRAY['golden_temple1.jpg', 'golden_temple2.jpg']
WHERE name = 'Golden Temple';

-- Set some images for the heritage sites
UPDATE public.heritage_sites SET image_url = 'https://example.com/taj_mahal.jpg' WHERE name = 'Taj Mahal';
UPDATE public.heritage_sites SET image_url = 'https://example.com/red_fort.jpg' WHERE name = 'Red Fort';
UPDATE public.heritage_sites SET image_url = 'https://example.com/varanasi.jpg' WHERE name = 'Varanasi Ghats';
UPDATE public.heritage_sites SET image_url = 'https://example.com/hampi.jpg' WHERE name = 'Hampi';
UPDATE public.heritage_sites SET image_url = 'https://example.com/golden_temple.jpg' WHERE name = 'Golden Temple';