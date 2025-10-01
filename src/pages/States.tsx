import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const States = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Interactive India Map</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Explore 28 states and 8 union territories - Coming Soon!
          </p>
          <div className="bg-muted/30 rounded-2xl p-12 max-w-4xl mx-auto">
            <p className="text-lg">
              The interactive map feature with detailed state information will be available here.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default States;
