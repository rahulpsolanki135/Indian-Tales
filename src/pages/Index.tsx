import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import FeaturedSection from "@/components/FeaturedSection";
import HeritageOfTheDay from "@/components/HeritageOfTheDay";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <StatsSection />
      <FeaturedSection />
      <HeritageOfTheDay />
      <Footer />
    </div>
  );
};

export default Index;
