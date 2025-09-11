import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types matching your sunset_photos table
export interface SunsetPhoto {
  id: string
  user_id?: string
  storage_path: string
  title?: string
  taken_at?: string
  latitude?: number
  longitude?: number
  width?: number
  height?: number
  bytes?: number
  created_at: string
  created_by?: string
  status: 'pending' | 'approved' | 'rejected'
}

export interface Database {
  public: {
    Tables: {
      sunset_photos: {
        Row: SunsetPhoto
        Insert: Omit<SunsetPhoto, 'id' | 'created_at'>
        Update: Partial<Omit<SunsetPhoto, 'id' | 'created_at'>>
      }
      admins: {
        Row: { user_id: string }
        Insert: { user_id: string }
        Update: { user_id: string }
      }
    }
    Enums: {
      photo_status: 'pending' | 'approved' | 'rejected'
    }
  }
}
