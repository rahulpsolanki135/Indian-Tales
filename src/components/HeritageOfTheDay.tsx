import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeritageOfTheDay = () => {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <Award className="w-5 h-5" />
            <span className="font-semibold">Heritage of the Day</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Taj Mahal - Symbol of Eternal Love
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A UNESCO World Heritage Site and one of the New Seven Wonders of the World
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group animate-scale-in">
            <img
              src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=80"
              alt="Taj Mahal"
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-4 text-sm mb-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Agra, Uttar Pradesh
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Built: 1632-1653
                </span>
              </div>
            </div>
          </div>

          <Card className="border-0 shadow-lg animate-fade-in">
            <CardContent className="p-8">
              <div className="prose prose-lg">
                <h3 className="text-2xl font-bold mb-4">The Monument of Love</h3>
                <p className="text-muted-foreground mb-4">
                  The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna. 
                  It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his 
                  favorite wife, Mumtaz Mahal.
                </p>
                <p className="text-muted-foreground mb-6">
                  The tomb is the centerpiece of a 17-hectare complex, which includes a mosque and a guest house, 
                  and is set in formal gardens bounded on three sides by a crenellated wall. Construction of the 
                  mausoleum was essentially completed in 1643.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">20,000+</div>
                    <div className="text-sm text-muted-foreground">Artisans</div>
                  </div>
                  <div className="bg-secondary/5 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-secondary mb-1">22 Years</div>
                    <div className="text-sm text-muted-foreground">Construction</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                    onClick={() => navigate('/ARVR')}
                  >
                    Take Virtual Tour
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    onClick={() => navigate('/heritage')}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HeritageOfTheDay;
