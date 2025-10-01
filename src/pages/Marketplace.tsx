import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ShoppingBag } from "lucide-react";

const Marketplace = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
            <ShoppingBag className="w-5 h-5" />
            <span className="font-semibold">Artisan Marketplace</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Support Traditional Artisans</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Shop authentic handicrafts and support Indian artisans - Coming Soon!
          </p>
          <div className="bg-muted/30 rounded-2xl p-12 max-w-4xl mx-auto">
            <p className="text-lg">
              The artisan marketplace featuring authentic handicrafts, textiles, and traditional products will be available here.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Marketplace;
