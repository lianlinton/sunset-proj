import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Sunset, Camera, Heart } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Sunset className="h-6 w-6 text-orange-500" />
            About Neheere
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              Welcome to <strong>Neheere</strong>, a curated collection celebrating the most breathtaking sunset moments from around the world. Our name comes from the Hindi word meaning "to look" or "to gaze," perfectly capturing our mission to help you pause and appreciate nature's daily masterpiece.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-blue-500" />
                <h3 className="font-semibold">Our Mission</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                To create a global community of sunset enthusiasts, sharing the beauty and wonder of golden hour moments that connect us all, regardless of where we are in the world.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <h3 className="font-semibold">Our Vision</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Every sunset is unique, and every moment deserves to be captured and shared. We believe in the power of these fleeting moments to inspire peace, reflection, and connection.
              </p>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-semibold mb-2">Join Our Community</h4>
            <p className="text-sm text-muted-foreground">
              Whether you're a professional photographer or someone who simply stops to appreciate the sky's evening show, we invite you to share your sunset moments with our growing community. Each photo tells a story, captures a feeling, and preserves a memory that deserves to be celebrated.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}