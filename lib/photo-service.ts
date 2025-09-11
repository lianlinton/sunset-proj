import { supabase, SunsetPhoto } from './supabase'

export class PhotoService {
  // Get all photos (since RLS is disabled)
  static async getAllPhotos(): Promise<SunsetPhoto[]> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching photos:', error)
      throw error
    }

    return data || []
  }

  // Get featured photo (first photo)
  static async getFeaturedPhoto(): Promise<SunsetPhoto | null> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)

    if (error) {
      console.error('Error fetching featured photo:', error)
      return null
    }

    // Return the first photo or null if no photos exist
    return data && data.length > 0 ? data[0] : null
  }

  // Get photo by ID
  static async getPhotoById(id: string): Promise<SunsetPhoto | null> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .select('*')
      .eq('id', id)

    if (error) {
      console.error('Error fetching photo:', error)
      return null
    }

    // Return the first photo or null if no photos exist
    return data && data.length > 0 ? data[0] : null
  }

  // Search photos by title
  static async searchPhotos(query: string): Promise<SunsetPhoto[]> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .select('*')
      .ilike('title', `%${query}%`)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error searching photos:', error)
      throw error
    }

    return data || []
  }

  // Submit new photo
  static async submitPhoto(photo: Omit<SunsetPhoto, 'id' | 'created_at'>): Promise<SunsetPhoto> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .insert(photo)
      .select()

    if (error) {
      console.error('Error submitting photo:', error)
      throw error
    }

    // Return the first inserted photo
    return data && data.length > 0 ? data[0] : null
  }

  // Update photo (admin only)
  static async updatePhoto(id: string, updates: Partial<SunsetPhoto>): Promise<SunsetPhoto> {
    const { data, error } = await supabase
      .from('sunset_photos')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating photo:', error)
      throw error
    }

    return data
  }

  // Delete photo (admin only)
  static async deletePhoto(id: string): Promise<void> {
    const { error } = await supabase
      .from('sunset_photos')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting photo:', error)
      throw error
    }
  }

  // Get photo URL from storage path
  static getPhotoUrl(storagePath: string): string {
    const { data } = supabase.storage.from('sunset-photos').getPublicUrl(storagePath)
    return data.publicUrl
  }

  // Upload photo to storage
  static async uploadPhoto(file: File, path: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('sunset-photos')
      .upload(path, file)

    if (error) {
      console.error('Error uploading photo:', error)
      throw error
    }

    return data.path
  }
}
