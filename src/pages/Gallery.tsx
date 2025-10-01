import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Camera } from "lucide-react";

const Gallery = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-turquoise/10 text-turquoise px-4 py-2 rounded-full mb-4">
            <Camera className="w-5 h-5" />
            <span className="font-semibold">Digital Gallery</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Art & Photography Gallery</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Explore traditional art, crafts, and cultural treasures - Coming Soon!
          </p>
          <div className="bg-muted/30 rounded-2xl p-12 max-w-4xl mx-auto">
            <p className="text-lg">
              The digital gallery featuring traditional art, photography, and cultural exhibitions will be available here.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
