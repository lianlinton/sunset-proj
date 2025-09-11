-- Insert sample sunset photos for testing
-- Run this in your Supabase SQL Editor

INSERT INTO public.sunset_photos (
  storage_path,
  title,
  taken_at,
  latitude,
  longitude,
  width,
  height,
  bytes,
  status
) VALUES 
(
  'sample-sunset-1.jpg',
  'Golden Hour in Tuscany',
  NOW() - INTERVAL '1 day',
  43.7711,
  11.2486,
  1920,
  1080,
  2048000,
  'approved'
),
(
  'sample-sunset-2.jpg',
  'Santorini Sunset Dreams',
  NOW() - INTERVAL '2 days',
  36.3932,
  25.4615,
  1920,
  1080,
  1856000,
  'approved'
),
(
  'sample-sunset-3.jpg',
  'Maldives Paradise',
  NOW() - INTERVAL '3 days',
  4.1755,
  73.5093,
  1920,
  1080,
  2200000,
  'approved'
),
(
  'sample-sunset-4.jpg',
  'Desert Dusk',
  NOW() - INTERVAL '4 days',
  31.6295,
  -7.9811,
  1920,
  1080,
  1980000,
  'approved'
),
(
  'sample-sunset-5.jpg',
  'Mountain Vista',
  NOW() - INTERVAL '5 days',
  -51.7963,
  -59.5236,
  1920,
  1080,
  2100000,
  'approved'
);
