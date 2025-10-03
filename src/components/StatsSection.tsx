import { useEffect, useState } from "react";
import { MapPin, Calendar, Users, Video } from "lucide-react";

const stats = [
  { icon: MapPin, label: "UNESCO Heritage Sites", value: 42, suffix: "" },
  { icon: Calendar, label: "Sacred Festivals", value: 365, suffix: "+" },
  { icon: Users, label: "Years of Heritage", value: 5000, suffix: "+" },
  { icon: Video, label: "Virtual Journeys", value: 180, suffix: "+" },
];

const StatsSection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            India's Heritage in Numbers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Witness the magnitude of India's cultural wealth and our commitment to preserving it for future generations
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon: Icon, label, value, suffix, delay }: any) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const increment = value / 50;
      const counter = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(counter);
        } else {
          setCount(Math.floor(start));
        }
      }, 30);
      return () => clearInterval(counter);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div className="text-center animate-fade-in">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white mb-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
        <Icon className="w-8 h-8" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </div>
  );
};

export default StatsSection;
