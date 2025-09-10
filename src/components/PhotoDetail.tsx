import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ArrowLeft, MapPin, User } from "lucide-react";

interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  location: string;
  photographer: string;
  story: string;
}

interface PhotoDetailProps {
  photo: Photo;
  onBack: () => void;
}

export function PhotoDetail({ photo, onBack }: PhotoDetailProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="p-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover:bg-accent"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Gallery
        </Button>

        <div className="max-w-4xl mx-auto">
          {/* Main Image */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg border border-border mb-8">
            <div className="aspect-[16/10] overflow-hidden">
              <ImageWithFallback
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Story Section */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              The Story Behind the Shot
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-muted-foreground leading-relaxed text-base mb-6">
                {photo.story}
              </p>
            </div>
            
            {/* Photo Info */}
            <div className="pt-6 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span><span className="font-medium">Photographer:</span> {photo.photographer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span><span className="font-medium">Location:</span> {photo.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}