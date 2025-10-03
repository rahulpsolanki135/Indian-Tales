import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Crown, Music, Palette, Mountain, Heart, Star } from "lucide-react";

const culturalHighlights = [
  {
    id: 1,
    title: "Classical Dance Forms",
    description: "Eight magnificent classical dance traditions showcasing divine stories through graceful movements",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
    icon: Music,
    tags: ["Bharatanatyam", "Kathak", "Odissi", "Kuchipudi"],
    gradient: "from-pink-500 to-purple-600"
  },
  {
    id: 2,
    title: "Royal Palaces & Forts",
    description: "Majestic architectural marvels that narrate tales of valor, romance, and grandeur",
    image: "https://images.unsplash.com/photo-1571048439695-09c6e1d0d075?w=600&q=80",
    icon: Crown,
    tags: ["Rajasthan", "Mysore", "Hyderabad", "Gwalior"],
    gradient: "from-amber-500 to-orange-600"
  },
  {
    id: 3,
    title: "Sacred Art Traditions",
    description: "Divine artistic expressions that connect the earthly with the spiritual realm",
    image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=600&q=80",
    icon: Palette,
    tags: ["Madhubani", "Warli", "Tanjore", "Miniature"],
    gradient: "from-green-500 to-teal-600"
  },
  {
    id: 4,
    title: "Himalayan Heritage",
    description: "Ancient monasteries and spiritual traditions nestled in the world's highest peaks",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    icon: Mountain,
    tags: ["Tibet", "Buddhism", "Ladakh", "Himachal"],
    gradient: "from-blue-500 to-indigo-600"
  }
];

const CulturalHighlights = () => {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full mb-4">
            <Star className="w-5 h-5" />
            <span className="font-semibold">Cultural Treasures</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            India's Living Cultural Legacy
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore the diverse cultural expressions that have flourished across the subcontinent for millennia, 
            each telling a unique story of devotion, artistry, and human creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {culturalHighlights.map((highlight, index) => (
            <Card
              key={highlight.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 animate-fade-in bg-white"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={highlight.image}
                  alt={highlight.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${highlight.gradient} opacity-70 group-hover:opacity-50 transition-opacity`} />
                
                {/* Icon */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                  <highlight.icon className="w-6 h-6 text-gray-700" />
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{highlight.title}</h3>
                </div>
              </div>

              <CardContent className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{highlight.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {highlight.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Button 
                    variant="ghost" 
                    className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 p-0 h-auto font-semibold"
                    onClick={() => navigate('/heritage')}
                  >
                    Discover More →
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                    onClick={() => navigate('/gallery')}
                  >
                    <Heart className="w-4 h-4 mr-1" />
                    View Gallery
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl"
            onClick={() => navigate('/states')}
          >
            Explore All Heritage Sites
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CulturalHighlights;