import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const sites = [
  {
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    type: "UNESCO World Heritage Site",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80"
  },
  {
    name: "Red Fort",
    location: "Delhi",
    type: "UNESCO World Heritage Site",
    image: "https://images.unsplash.com/photo-1597076545399-91a5c572e2d4?w=800&q=80"
  },
  {
    name: "Hampi",
    location: "Karnataka",
    type: "UNESCO World Heritage Site",
    image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80"
  },
  {
    name: "Khajuraho Temples",
    location: "Madhya Pradesh",
    type: "UNESCO World Heritage Site",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"
  },
  {
    name: "Ajanta Caves",
    location: "Maharashtra",
    type: "UNESCO World Heritage Site",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"
  },
  {
    name: "Mysore Palace",
    location: "Karnataka",
    type: "Heritage Monument",
    image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80"
  }
];

const Heritage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <Award className="w-5 h-5" />
              <span className="font-semibold">Heritage Sites</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Explore India's Magnificent Heritage
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover ancient temples, grand forts, and architectural marvels that tell the story of India's glorious past
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sites.map((site, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={site.image}
                    alt={site.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent/90 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      {site.type}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{site.name}</h3>
                    <p className="flex items-center gap-1 text-sm">
                      <MapPin className="w-4 h-4" />
                      {site.location}
                    </p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Button className="w-full hero-gradient text-white">
                    Explore Site
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Heritage;
