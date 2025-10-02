import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ShoppingBag } from "lucide-react";

const Marketplace = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="pt-24 section-padding flex-grow">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
            <ShoppingBag className="w-5 h-5" />
            <span className="font-semibold">Artisan Marketplace</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Support Traditional Artisans</h1>
          <p className="text-xl text-muted-foreground mb-6 animate-pulse">
            Shop authentic handicrafts and support Indian artisans - Coming Soon!
          </p>

          <div className="bg-muted/30 rounded-2xl p-10 max-w-5xl mx-auto mb-12">
            <p className="text-lg mb-8">
              The artisan marketplace featuring authentic handicrafts, textiles, and traditional products will be available here.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {/* Mock product cards */}
              {[
                { id: 1, name: "Handwoven Textile", description: "Traditional handwoven fabric crafted by skilled artisans." },
                { id: 2, name: "Clay Pottery", description: "Beautifully crafted clay pots perfect for home decor." },
                { id: 3, name: "Wooden Carvings", description: "Intricate wooden carvings representing tribal art." }
              ].map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md p-6 text-left hover:shadow-lg transition-shadow">
                  <div className="h-40 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-400 font-semibold">
                    Image Placeholder
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="px-8 py-3 bg-secondary text-white font-semibold rounded-full hover:bg-secondary-dark transition"
            onClick={() => alert("Subscribed for updates!")}
          >
            Notify Me When Live
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
