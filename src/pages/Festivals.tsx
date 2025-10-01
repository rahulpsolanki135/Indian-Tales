import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const festivals = [
  {
    name: "Diwali - Festival of Lights",
    date: "October/November",
    image: "https://images.unsplash.com/photo-1605722243979-fe0be8158232?w=800&q=80",
    description: "The festival of lights celebrated across India with diyas, fireworks, and sweets."
  },
  {
    name: "Holi - Festival of Colors",
    date: "March",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80",
    description: "A vibrant celebration of spring with colors, music, and joy."
  },
  {
    name: "Durga Puja",
    date: "September/October",
    image: "https://images.unsplash.com/photo-1583339793403-3d9b001b6008?w=800&q=80",
    description: "Grand celebration honoring Goddess Durga, especially in West Bengal."
  },
  {
    name: "Navratri & Garba",
    date: "September/October",
    image: "https://images.unsplash.com/photo-1545550833-1fb1de611bf7?w=800&q=80",
    description: "Nine nights of dance, devotion, and celebration across Gujarat."
  }
];

const Festivals = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="font-semibold">Festivals Calendar</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Celebrate India's Vibrant Festivals
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the colors, traditions, and joy of India's diverse cultural celebrations throughout the year
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.map((festival, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-medium">{festival.date}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{festival.name}</h3>
                  <p className="text-muted-foreground text-sm">{festival.description}</p>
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

export default Festivals;
