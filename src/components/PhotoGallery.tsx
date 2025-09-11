import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star } from "lucide-react";

interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  location: string;
  photographer: string;
  story: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  featuredPhoto: Photo | null;
  searchQuery: string;
  onPhotoClick: (photo: Photo) => void;
}

export function PhotoGallery({ photos, featuredPhoto, searchQuery, onPhotoClick }: PhotoGalleryProps) {
  // Filter photos based on search query
  const filteredPhotos = photos.filter(photo =>
    photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    photo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    photo.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="ml-60 min-h-screen bg-background">
      <div className="p-8">
        {/* Pic of the Day Section */}
        {!searchQuery && featuredPhoto && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Star className="h-6 w-6 text-yellow-500 fill-current" />
              <h2 className="text-2xl font-bold text-foreground">Pic of the Day</h2>
            </div>
            <div 
              className="bg-card rounded-xl overflow-hidden shadow-lg border border-border cursor-pointer hover:shadow-xl transition-shadow duration-300"
              onClick={() => onPhotoClick(featuredPhoto)}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src={featuredPhoto.url}
                  alt={featuredPhoto.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{featuredPhoto.title}</h3>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{featuredPhoto.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{featuredPhoto.location}</span>
                  <span>by {featuredPhoto.photographer}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Results Header */}
        {searchQuery && (
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing results for "{searchQuery}"
            </p>
          </div>
        )}

        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchQuery ? "No photos match your search." : "No photos to display."}
            </p>
            <p className="text-muted-foreground mt-2">
              Try adjusting your search terms or submit new photos!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group bg-card rounded-lg overflow-hidden shadow-sm border border-border hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => onPhotoClick(photo)}
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}