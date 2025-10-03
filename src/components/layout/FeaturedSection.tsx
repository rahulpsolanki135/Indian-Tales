import { Calendar, MapPin, Camera, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: MapPin,
    title: "Interactive India Map",
    description: "Explore 28 states and 8 union territories with detailed heritage information",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    color: "from-primary to-accent",
    path: "/states"
  },
  {
    icon: Calendar,
    title: "Festival Calendar",
    description: "Discover and celebrate India's vibrant festivals throughout the year",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80",
    color: "from-secondary to-turquoise",
    path: "/festivals"
  },
  {
    icon: Camera,
    title: "Heritage Sites",
    description: "Virtual tours of UNESCO sites and ancient monuments",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    color: "from-accent to-primary",
    path: "/heritage"
  },
  {
    icon: Sparkles,
    title: "Digital Gallery",
    description: "Explore traditional art, crafts, and cultural treasures",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    color: "from-turquoise to-secondary",
    path: "/gallery"
  }
];

const FeaturedSection = () => {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Discover India</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Experience India's Rich Heritage
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Immerse yourself in the rich tapestry of Indian culture, traditions, and timeless beauty spanning over 5,000 years
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in cursor-pointer bg-white"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => navigate(feature.path)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} opacity-60 group-hover:opacity-40 transition-opacity`} />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                  <feature.icon className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <Button 
                  variant="ghost" 
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange/10 p-0 h-auto font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(feature.path);
                  }}
                >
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
