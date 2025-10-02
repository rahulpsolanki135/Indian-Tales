import CityCard from "./CityCard";
import { ScanEye, Globe, Sparkles, ArrowRight } from "lucide-react";
const Cities = () => {
  // Monument data with virtual tour URLs
  const monuments = [
    {
      url: "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&h=400&fit=crop&crop=center",
      name: "Taj Mahal",
      cityDes: "A UNESCO World Heritage site and symbol of eternal love, built in the 17th century by Emperor Shah Jahan",
      cityTitle: "Taj Mahal",
      cityUrl: "https://www.airpano.com/embed.php?3D=taj-mahal-india-2"
    },
    {
      url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&h=400&fit=crop&crop=center", 
      name: "Agra Fort",
      cityDes: "A historic fortified palace showcasing exquisite Mughal architecture and imperial grandeur",
      cityTitle: "Agra Fort",
      cityUrl: "https://www.airpano.com/embed.php?3D=agra-fort-india"
    },
    {
      url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop&crop=center",
      name: "Swaminarayan Akshardham",
      cityDes: "A magnificent temple complex celebrating Indian culture, spirituality, and architectural excellence",
      cityTitle: "Swaminarayan Akshardham",
      cityUrl: "https://www.airpano.com/embed.php?3D=akshardham-india"
    },
    {
      url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=500&h=400&fit=crop&crop=center",
      name: "Varanasi",
      cityDes: "One of the world's oldest living cities, a sacred spiritual center on the holy banks of river Ganges",
      cityTitle: "Varanasi",
      cityUrl: "https://www.airpano.com/embed.php?3D=india_varanasi"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Hero Section */}
      <div className="relative py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <ScanEye className="w-10 h-10 text-orange-600" />
            <Globe className="w-8 h-8 text-orange-500" />
            <Sparkles className="w-6 h-6 text-orange-400" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Immersive 360° & AR/VR Tours
            <span className="block text-orange-600 mt-2">
              of India's Iconic Monuments
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Step into India's most magnificent heritage sites through cutting-edge virtual
            reality technology. Experience detailed 360° views, rich historical narratives,
            and immersive cultural journeys that bring ancient wonders to life.
          </p>

          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-gray-600">
              <Globe className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Powered by AirPano</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <ScanEye className="w-5 h-5 text-orange-500" />
              <span className="font-medium">4 Virtual Experiences</span>
            </div>
          </div>
        </div>
      </div>

      {/* Virtual Tours Grid */}
      <div className="pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {monuments.map((monument, index) => (
              <div
                key={monument.name}
                className="virtual-tour-card"
                style={{
                  animationDelay: `${index * 150}ms`,
                  '--index': index 
                } as React.CSSProperties}
              >
                <CityCard
                  url={monument.url}
                  name={monument.name}
                  cityDes={monument.cityDes}
                  cityTitle={monument.cityTitle}
                  cityUrl={monument.cityUrl}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Click on any monument above to start your immersive virtual
              exploration of India's incredible heritage.
            </p>
            <div className="flex items-center justify-center gap-2 text-orange-600">
              <span className="font-medium">Start Exploring</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cities;
// --- IGNORE ---
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "./ui/button";
// import { LogOut, User } from "lucide-react";
// import { useAuth } from "../hooks/useAuth";
// import { navItems } from "../data/navItems";