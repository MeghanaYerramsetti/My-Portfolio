import { Heart, Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-portfolio-dark text-white py-8">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-white/80 flex items-center justify-center space-x-2">
            <span>&copy; 2024 Meghana Yerramsetti. Built with</span>
            <Heart className="w-4 h-4 text-portfolio-accent animate-ai-pulse" />
            <span>and</span>
            <Coffee className="w-4 h-4 text-portfolio-secondary animate-float" />
          </p>
          <div className="mt-4">
            <p className="text-xs text-white/60">
              Enhanced with AI-powered features • Optimized for performance • Accessible design
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}