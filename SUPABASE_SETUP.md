# Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully initialized

## 2. Set up the Database

Run the SQL commands you already executed in your Supabase SQL editor:

```sql
-- Your existing schema (already run)
create table if not exists public.sunset_photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  storage_path text not null,              
  title text,
  taken_at timestamptz,
  latitude double precision,
  longitude double precision,
  width int,
  height int,
  bytes bigint,
  created_at timestamptz not null default now()
);

create type photo_status as enum ('pending','approved','rejected');

alter table public.sunset_photos
  add column created_by uuid references auth.users(id),
  add column status photo_status not null default 'pending';

-- ... rest of your existing schema
```

## 3. Set up Storage

1. Go to Storage in your Supabase dashboard
2. Create a new bucket called `sunset-photos`
3. Set the bucket to public (so photos can be viewed)
4. Configure the bucket policies:

```sql
-- Allow public read access to approved photos
CREATE POLICY "Public can view approved photos" ON storage.objects
FOR SELECT USING (bucket_id = 'sunset-photos');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'sunset-photos' AND auth.role() = 'authenticated');

-- Allow users to update their own uploads
CREATE POLICY "Users can update own uploads" ON storage.objects
FOR UPDATE USING (bucket_id = 'sunset-photos' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## 4. Environment Variables

Create a `.env.local` file in your project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

You can find these values in:
- Project Settings → API → Project URL
- Project Settings → API → anon public key
- Project Settings → API → service_role secret key

## 5. Test the Setup

1. Run `npm run dev`
2. Try submitting a photo through the Submit Photo modal
3. Check your Supabase dashboard to see the photo in the database and storage

## 6. Admin Setup (Optional)

To approve/reject photos, add yourself as an admin:

```sql
-- Replace 'your-user-id' with your actual user ID from auth.users
INSERT INTO public.admins (user_id) VALUES ('your-user-id');
```

You can find your user ID in the Authentication → Users section of your Supabase dashboard.
