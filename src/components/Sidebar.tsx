import { Search, Upload, Info } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface SidebarProps {
  onAboutClick: () => void;
  onSubmitClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isVisible: boolean;
}

export function Sidebar({ onAboutClick, onSubmitClick, searchQuery, onSearchChange, isVisible }: SidebarProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed left-0 top-0 h-screen w-60 bg-sidebar border-r border-sidebar-border p-6 overflow-y-auto">
      <div className="space-y-4">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-xl font-bold text-sidebar-foreground tracking-wide">
            Neheere
          </h1>
          <p className="text-xs text-sidebar-foreground/70 mt-1">
            Capturing Golden Moments
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={onAboutClick}
          >
            <Info className="mr-2 h-4 w-4" />
            About Us
          </Button>
        </div>

        {/* Search */}
        <div className="space-y-2">
          <label className="text-sm text-sidebar-foreground/80">Search Photos</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sidebar-foreground/50 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search sunsets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/50"
            />
          </div>
        </div>

        {/* Submit Photos Button */}
        <Button
          onClick={onSubmitClick}
          className="w-full bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
        >
          <Upload className="mr-2 h-4 w-4" />
          Submit Photos
        </Button>

        {/* Decorative element */}
        <div className="mt-8 p-4 bg-sidebar-accent rounded-lg border border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/70 text-center italic">
            "Every sunset brings the promise of a new dawn"
          </p>
        </div>
      </div>
    </div>
  );
}