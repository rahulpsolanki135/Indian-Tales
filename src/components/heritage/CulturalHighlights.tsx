import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Crown, Music, Palette, Mountain, Heart, Star } from "lucide-react";

const culturalHighlights = [
  {
    id: 1,
    title: "Classical Dance",
    description: "Sacred traditions of Bharatanatyam, Kathak, and Odissi",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
    icon: Music,
    gradient: "from-pink-500 to-purple-600"
  },
  {
    id: 2,
    title: "Royal Architecture",
    description: "Majestic palaces and forts across India",
    image: "https://images.unsplash.com/photo-1571048439695-09c6e1d0d075?w=400&q=80",
    icon: Crown,
    gradient: "from-amber-500 to-orange-600"
  },
  {
    id: 3,
    title: "Sacred Arts",
    description: "Divine expressions in Madhubani and Warli",
    image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=400&q=80",
    icon: Palette,
    gradient: "from-green-500 to-teal-600"
  }
];

const CulturalHighlights = () => {
  const navigate = useNavigate();

  return (
    <section className="py-12 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-3 py-1.5 rounded-full mb-3 text-sm">
            <Star className="w-4 h-4" />
            <span className="font-medium">Cultural Legacy</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-800">
            Living Heritage
          </h2>
          <p className="text-sm text-gray-600 max-w-xl mx-auto">
            Discover India's timeless cultural treasures
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {culturalHighlights.map((highlight, index) => (
            <Card
              key={highlight.id}
              className="group overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in bg-white cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => navigate('/heritage')}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={highlight.image}
                  alt={highlight.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${highlight.gradient} opacity-60 group-hover:opacity-40 transition-opacity`} />
                
                {/* Icon */}
                <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                  <highlight.icon className="w-4 h-4 text-gray-700" />
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-lg font-bold text-white">{highlight.title}</h3>
                </div>
              </div>

              <CardContent className="p-4">
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{highlight.description}</p>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 p-0 h-auto font-medium text-sm"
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

export default CulturalHighlights;