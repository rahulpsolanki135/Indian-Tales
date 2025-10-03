import { Navigation, Hero, StatsSection, FeaturedSection, Footer } from "@/components/layout";
import { HeritageSlider, HeritageOfTheDay } from "@/components/heritage";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <Navigation />
      <Hero />
      <FeaturedSection />
      <StatsSection />
      <HeritageSlider />
      <HeritageOfTheDay />
      <Footer />
    </div>
  );
};

export default Index;
