import { useState } from "react";
import { Sidebar } from "../src/components/Sidebar";
import { PhotoGallery } from "../src/components/PhotoGallery";
import { PhotoDetail } from "../src/components/PhotoDetail";
import { AboutModal } from "../src/components/AboutModal";
import { SubmitPhotoModal } from "../src/components/SubmitPhotoModal";
import { Toaster } from "../src/components/ui/sonner";

// Sample sunset photos data
const samplePhotos = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1629161156834-67f7a989ca67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBzdW5zZXQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU3MDE3NjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Golden Hour Landscape",
    description: "A breathtaking landscape bathed in the warm glow of golden hour, creating perfect silhouettes against the vibrant sky.",
    location: "Tuscany, Italy",
    photographer: "Marco Antonelli",
    story: "I stumbled upon this scene while cycling through the Tuscan countryside on a spontaneous weekend trip. The day had been overcast, and I was almost ready to head back when the clouds suddenly parted, revealing this incredible golden light. The cypress trees, which are so iconic to this region, stood like ancient sentinels against the glowing sky. I quickly stopped my bike and captured this moment, knowing I was witnessing something truly special. This photograph reminds me that sometimes the most beautiful moments come when we least expect them, and that nature has a way of rewarding those who venture off the beaten path with patience and an open heart."
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1730150237990-3ff7639ae98d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzU2OTUxMDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Golden Sky Dreams",
    description: "Layers of golden clouds stretch across the evening sky, painting nature's most beautiful canvas with warm, dreamy hues.",
    location: "Santorini, Greece",
    photographer: "Elena Papadopoulos",
    story: "This was taken on the last evening of my honeymoon in Santorini. My husband and I had been exploring the island for a week, but this particular sunset from Oia was unlike any other. The clouds formed these perfect layers, each one catching the light differently as the sun descended toward the Aegean Sea. We sat there in comfortable silence, both of us knowing we were witnessing something magical. The golden hour light seemed to last forever that night, as if time itself had slowed down to let us savor this moment. Every time I look at this photo, I'm transported back to that feeling of pure contentment and wonder. It represents not just a beautiful sunset, but the beginning of our new life together."
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1716665009226-d5e5d39db0e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHN1bnNldCUyMGhvcml6b258ZW58MXx8fHwxNzU3MDE3NjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Colorful Horizon Magic",
    description: "A spectacular display of colors dancing across the horizon as day transitions to night, creating a magical atmosphere.",
    location: "Maldives",
    photographer: "Ahmed Rasheed",
    story: "Growing up in the Maldives, I've seen thousands of sunsets, but this one was different. It was during the monsoon season, and we'd had storms for days. When the weather finally cleared, the sky exploded with colors I'd never seen before - deep purples, vibrant oranges, and soft pinks all blending together like an artist's palette. I was standing on the deck of my family's fishing boat, returning from a day at sea, when this spectacle unfolded before us. My father, who has been fishing these waters for over thirty years, said he'd never seen anything quite like it. The reflection on the calm water doubled the beauty, creating a perfect mirror image. This photo captures not just a sunset, but a moment of pure gratitude for the natural beauty of my homeland."
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1627011997494-8bb937dc120b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMHN1bnNldCUyMGNsb3Vkc3xlbnwxfHx8fDE3NTcwMTc2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Dramatic Cloud Formation",
    description: "Dramatic clouds create an epic stage for the setting sun, with bold contrasts and striking formations across the sky.",
    location: "Grand Canyon, USA",
    photographer: "Sarah Mitchell",
    story: "I had been planning this trip to the Grand Canyon for months, hoping to capture the perfect sunset shot. After two days of disappointing weather, I almost gave up. But on my final evening, as I stood at Desert View Point, the sky began to transform into something beyond my wildest dreams. These massive storm clouds rolled in from the east, creating this incredible contrast with the setting sun. The interplay of light and shadow across the canyon walls was mesmerizing, with the dramatic clouds adding an almost theatrical quality to the scene. I stood there for over an hour, completely captivated by nature's grand performance. This photograph reminds me why I fell in love with landscape photography - those rare moments when all the elements align to create something truly extraordinary."
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1544791577-6697d1dede5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHN1bnNldCUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzU3MDE3NjIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Ocean Sunset Reflection",
    description: "Perfect reflections of the sunset paint the ocean surface with liquid gold, creating a mirror image of heaven and earth.",
    location: "Bali, Indonesia",
    photographer: "Komang Suardika",
    story: "This photograph was taken at Tanah Lot, one of Bali's most sacred temples, during the Nyepi celebration - our Day of Silence. As a local photographer, I've captured many sunsets here, but this evening was particularly special. The tide was perfectly low, creating this mirror-like surface that reflected the golden sky with stunning clarity. The absence of the usual crowds due to the holiday made the moment even more profound and peaceful. In Balinese Hindu culture, we believe that Tanah Lot is guarded by sea snakes, and on this evening, the mystical atmosphere felt especially strong. The perfect reflection seemed to connect the earthly and divine realms, embodying the spiritual significance of this holy place. This image represents the harmony between nature and spirituality that is so central to our way of life in Bali."
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1721171997259-f92234b58b6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnNldCUyMHNpbGhvdWV0dGV8ZW58MXx8fHwxNzU3MDE3NjIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Mountain Silhouette",
    description: "Mountain peaks create stunning silhouettes against the vibrant sunset sky, showcasing nature's dramatic beauty and scale.",
    location: "Patagonia, Chile",
    photographer: "Carlos Rodriguez",
    story: "I was three weeks into a solo trekking expedition through Patagonia when I captured this image from a remote viewpoint in Torres del Paine National Park. The day had been challenging - strong winds, steep climbs, and unpredictable weather had pushed me to my limits. But as evening approached and I reached this ridge, I was rewarded with one of the most spectacular views of my life. The jagged peaks of the Andes stood like ancient titans against the burning sky, their silhouettes telling the story of millions of years of geological evolution. In that moment of solitude, surrounded by such raw natural beauty, I felt both incredibly small and deeply connected to something greater than myself. This photograph captures not just a sunset, but a moment of personal triumph and the humbling power of wilderness that makes Patagonia so special to adventurers like me."
  }
];

// Featured photo of the day
const featuredPhoto = {
  id: "featured",
  url: "https://images.unsplash.com/photo-1730150237990-3ff7639ae98d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzU2OTUxMDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  title: "Golden Sky Dreams",
  description: "Layers of golden clouds stretch across the evening sky, painting nature's most beautiful canvas with warm, dreamy hues.",
  location: "Santorini, Greece",
  photographer: "Elena Papadopoulos",
  story: "This was taken on the last evening of my honeymoon in Santorini. My husband and I had been exploring the island for a week, but this particular sunset from Oia was unlike any other. The clouds formed these perfect layers, each one catching the light differently as the sun descended toward the Aegean Sea. We sat there in comfortable silence, both of us knowing we were witnessing something magical. The golden hour light seemed to last forever that night, as if time itself had slowed down to let us savor this moment. Every time I look at this photo, I'm transported back to that feeling of pure contentment and wonder. It represents not just a beautiful sunset, but the beginning of our new life together."
};

interface Photo {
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
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleAboutClick = () => {
    setIsAboutOpen(true);
  };

  const handleSubmitClick = () => {
    setIsSubmitOpen(true);
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const handleBackToGallery = () => {
    setSelectedPhoto(null);
  };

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
          photos={samplePhotos}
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
