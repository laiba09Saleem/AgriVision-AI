import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import UploadSection from "@/components/UploadSection";
import { Leaf } from "lucide-react";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-16">
      <HeroSection />
      <FeaturesSection />
      <UploadSection />
    </main>
    <footer className="border-t border-border py-8 bg-secondary/30">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">PlantDoc — AI Plant Disease Detection</span>
        </div>
        <span className="text-xs text-muted-foreground">Built with CV + NLP</span>
      </div>
    </footer>
  </div>
);

export default Index;
