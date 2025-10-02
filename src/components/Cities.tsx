import CityCard from "@/components/CityCard";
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
    <section className="virtual-tours-section">
      <div className="tours-container">
        {/* Decorative Elements */}
        <div className="floating-elements">
          <div className="floating-circle circle-1" />
          <div className="floating-circle circle-2" />
          <div className="floating-circle circle-3" />
        </div>

        {/* Header Section */}
        <div className="tours-header">
          <div className="header-badge">
            <Sparkles className="w-4 h-4" />
            <span>Virtual Tours</span>
          </div>
          
          <h1 className="tours-title">
            <span className="title-main">Immersive 360° & AR/VR Tours</span>
            <span className="title-highlight">of India's Iconic Monuments</span>
          </h1>
          
          <p className="tours-description">
            Step into India's most magnificent heritage sites through cutting-edge virtual reality technology. 
            Experience detailed 360° views, rich historical narratives, and immersive cultural journeys that 
            bring ancient wonders to life.
          </p>
          
          <div className="tours-meta">
            <div className="meta-item">
              <Globe className="w-4 h-4" />
              <span>Powered by AirPano</span>
            </div>
            <div className="meta-divider">•</div>
            <div className="meta-item">
              <ScanEye className="w-4 h-4" />
              <span>4 Virtual Experiences</span>
            </div>
          </div>
        </div>

        {/* Monument Cards Grid */}
        <div className="monuments-grid">
          {monuments.map((monument, index) => (
            <div 
              key={monument.name}
              className="monument-card-wrapper"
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

        {/* Call to Action */}
        <div className="tours-cta">
          <div className="cta-content">
            <h3 className="cta-title">Ready to Begin Your Journey?</h3>
            <p className="cta-description">
              Click on any monument above to start your immersive virtual tour experience
            </p>
            <div className="cta-button">
              <span>Explore All Tours</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cities;