import { Star } from "lucide-react";
import "./HeritageSlider.css";

interface Heritage {
  id: number;
  name: string;
  image: string;
}

const heritageData: Heritage[] = [
  {
    id: 1,
    name: "Agra Fort",
    image: "/assets/heritage/agra-fort.jpg"
  },
  {
    id: 2,
    name: "Ajanta Caves",
    image: "/assets/heritage/ajanta-caves.jpg"
  },
  {
    id: 3,
    name: "Elephanta Caves",
    image: "/assets/heritage/elephanta-caves.jpg"
  },
  {
    id: 4,
    name: "Ellora Caves", 
    image: "/assets/heritage/ellora-caves.jpg"
  },
  {
    id: 5,
    name: "Sun Temple",
    image: "/assets/heritage/sun-temple.jpg"
  },
  {
    id: 6,
    name: "Fatehpur Sikri",
    image: "/assets/heritage/fatehpur-sikri.jpg"
  }
];

const HeritageSlider = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-3 py-1.5 rounded-full mb-4 text-sm">
            <Star className="w-4 h-4" />
            <span className="font-medium">Iconic Heritage</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Some iconic heritage sites in India
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Witness the grand Architecture! How about taking your kids on an exploration of India heritage this holiday season?
          </p>
        </div>

        <div className="heritage-slides-container">
          <div className="heritage-slides">
            {heritageData.map((heritage) => (
              <div 
                key={heritage.id}
                className="heritage-slide"
                style={{
                  backgroundImage: `url(${heritage.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <p className="heritage-slide-text">{heritage.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeritageSlider;