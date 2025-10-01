import { Calendar, MapPin, Camera, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MapPin,
    title: "Interactive India Map",
    description: "Explore 28 states and 8 union territories with detailed heritage information",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    color: "from-primary to-accent"
  },
  {
    icon: Calendar,
    title: "Festival Calendar",
    description: "Discover and celebrate India's vibrant festivals throughout the year",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80",
    color: "from-secondary to-turquoise"
  },
  {
    icon: Camera,
    title: "Heritage Sites",
    description: "Virtual tours of UNESCO sites and ancient monuments",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    color: "from-accent to-primary"
  },
  {
    icon: Sparkles,
    title: "Digital Gallery",
    description: "Explore traditional art, crafts, and cultural treasures",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    color: "from-turquoise to-secondary"
  }
];

const FeaturedSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore India's Heritage
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Immerse yourself in the rich tapestry of Indian culture, traditions, and timeless beauty
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} opacity-60 group-hover:opacity-40 transition-opacity`} />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-semibold">
                  Explore →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
