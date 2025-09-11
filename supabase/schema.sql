-- Create photos table
CREATE TABLE IF NOT EXISTS photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  photographer TEXT NOT NULL,
  location TEXT,
  tags TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_photos_updated_at 
    BEFORE UPDATE ON photos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON photos
  FOR SELECT USING (true);

-- Create policy for authenticated users to insert
CREATE POLICY "Allow authenticated users to insert" ON photos
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Create policy for authenticated users to update their own photos
CREATE POLICY "Allow authenticated users to update" ON photos
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Create policy for authenticated users to delete their own photos
CREATE POLICY "Allow authenticated users to delete" ON photos
  FOR DELETE USING (auth.role() = 'authenticated');

-- Insert sample data
INSERT INTO photos (title, description, image_url, photographer, location, tags, featured) VALUES
(
  'Golden Hour Landscape',
  'A breathtaking landscape bathed in the warm glow of golden hour, creating perfect silhouettes against the vibrant sky.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'Marco Antonelli',
  'Tuscany, Italy',
  ARRAY['landscape', 'golden hour', 'tuscany', 'nature'],
  true
),
(
  'Golden Sky Dreams',
  'Layers of golden clouds stretch across the evening sky, painting nature''s most beautiful canvas with warm, dreamy hues.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'Elena Papadopoulos',
  'Santorini, Greece',
  ARRAY['sky', 'clouds', 'golden', 'santorini'],
  false
),
(
  'Colorful Horizon Magic',
  'A spectacular display of colors dancing across the horizon as day transitions to night, creating a magical atmosphere.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'Ahmed Rasheed',
  'Maldives',
  ARRAY['sunset', 'horizon', 'colors', 'maldives'],
  false
),
(
  'Mountain Sunset Vista',
  'Majestic mountains silhouetted against a fiery sunset sky, showcasing the raw beauty of nature.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'Sarah Johnson',
  'Rocky Mountains, USA',
  ARRAY['mountains', 'sunset', 'silhouette', 'nature'],
  false
),
(
  'Ocean Sunset Waves',
  'Gentle waves reflecting the warm colors of the setting sun, creating a peaceful coastal scene.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'David Chen',
  'Big Sur, California',
  ARRAY['ocean', 'waves', 'sunset', 'coastal'],
  false
),
(
  'Desert Dusk',
  'The vast desert landscape transformed by the warm glow of dusk, creating an otherworldly atmosphere.',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'Maria Rodriguez',
  'Sahara Desert, Morocco',
  ARRAY['desert', 'dusk', 'sand', 'vast'],
  false
);
