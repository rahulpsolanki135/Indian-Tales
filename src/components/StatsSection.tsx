import { useEffect, useState } from "react";
import { MapPin, Calendar, Users, Video } from "lucide-react";

const stats = [
  { icon: MapPin, label: "Heritage Sites", value: 842, suffix: "+" },
  { icon: Calendar, label: "Festivals Covered", value: 150, suffix: "+" },
  { icon: Users, label: "Artisans Connected", value: 5000, suffix: "+" },
  { icon: Video, label: "Virtual Tours", value: 120, suffix: "+" },
];

const StatsSection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 via-background to-secondary/5 mandala-pattern">
      <div className="container mx-auto">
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
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent text-white mb-4 shadow-lg">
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
