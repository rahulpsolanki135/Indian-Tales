import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import FeaturedSection from "@/components/FeaturedSection";
import CulturalHighlights from "@/components/CulturalHighlights";
import HeritageOfTheDay from "@/components/HeritageOfTheDay";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <Navigation />
      <Hero />
      <FeaturedSection />
      <StatsSection />
      <CulturalHighlights />
      <HeritageOfTheDay />
      <Footer />
    </div>
  );
};

export default Index;
