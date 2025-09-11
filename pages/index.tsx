import { useState, useEffect } from "react";
import { Sidebar } from "../src/components/Sidebar";
import { PhotoGallery } from "../src/components/PhotoGallery";
import { PhotoDetail } from "../src/components/PhotoDetail";
import { AboutModal } from "../src/components/AboutModal";
import { SubmitPhotoModal } from "../src/components/SubmitPhotoModal";
import { Toaster } from "../src/components/ui/sonner";
import { PhotoService } from "../lib/photo-service";
import { SunsetPhoto } from "../lib/supabase";

// Convert Supabase SunsetPhoto to component Photo format
const convertPhoto = (dbPhoto: SunsetPhoto) => ({
  id: dbPhoto.id,
  url: PhotoService.getPhotoUrl(dbPhoto.storage_path),
  title: dbPhoto.title || 'Untitled Sunset',
  description: `A beautiful sunset captured on ${dbPhoto.taken_at ? new Date(dbPhoto.taken_at).toLocaleDateString() : 'an unknown date'}`,
  location: dbPhoto.latitude && dbPhoto.longitude ? `${dbPhoto.latitude.toFixed(4)}, ${dbPhoto.longitude.toFixed(4)}` : 'Unknown Location',
  photographer: 'Anonymous',
  story: dbPhoto.title || 'A beautiful sunset moment captured and shared with the world.'
});

interface ComponentPhoto {
  id: string;
  url: string;
  title: string;
  description: string;
  location: string;
  photographer: string;
  story: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<ComponentPhoto | null>(null);
  const [photos, setPhotos] = useState<ComponentPhoto[]>([]);
  const [featuredPhoto, setFeaturedPhoto] = useState<ComponentPhoto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleAboutClick = () => {
    setIsAboutOpen(true);
  };

  const handleSubmitClick = () => {
    setIsSubmitOpen(true);
  };

  const handlePhotoClick = (photo: ComponentPhoto) => {
    setSelectedPhoto(photo);
  };

  const handleBackToGallery = () => {
    setSelectedPhoto(null);
  };

  // Load photos from Supabase
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [allPhotos, featured] = await Promise.all([
          PhotoService.getAllPhotos(),
          PhotoService.getFeaturedPhoto()
        ]);
        
        setPhotos(allPhotos.map(convertPhoto));
        setFeaturedPhoto(featured ? convertPhoto(featured) : null);
      } catch (err) {
        console.error('Error loading photos:', err);
        setError('Failed to load photos. Please check your Supabase configuration.');
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, []);

  // Filter photos based on search query
  const filteredPhotos = photos.filter(photo => 
    photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    photo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    photo.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading beautiful sunsets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">{error}</p>
          <p className="text-muted-foreground">Please check your Supabase configuration in .env.local</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        onAboutClick={handleAboutClick}
        onSubmitClick={handleSubmitClick}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isVisible={!selectedPhoto}
      />
      
      {selectedPhoto ? (
        <PhotoDetail
          photo={selectedPhoto}
          onBack={handleBackToGallery}
        />
      ) : (
        <PhotoGallery 
          photos={filteredPhotos}
          featuredPhoto={featuredPhoto}
          searchQuery={searchQuery}
          onPhotoClick={handlePhotoClick}
        />
      )}
      
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
      
      <SubmitPhotoModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
      />
      
      <Toaster />
    </div>
  );
}
