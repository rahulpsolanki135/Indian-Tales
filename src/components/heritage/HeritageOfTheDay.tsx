import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Calendar, Award, X, Maximize2, RotateCcw, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HeritageOfTheDay = () => {
  const navigate = useNavigate();
  const [showVirtualTour, setShowVirtualTour] = useState(false);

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
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    onClick={() => setShowVirtualTour(true)}
                  >
                    🏛️ Launch AR Tour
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

      {/* AR-like Virtual Tour Modal */}
      <Dialog open={showVirtualTour} onOpenChange={setShowVirtualTour}>
        <DialogContent className="max-w-6xl h-[90vh] p-0 overflow-hidden bg-black border-none">
          <DialogHeader className="absolute top-4 left-4 right-4 z-10 flex flex-row items-center justify-between bg-black/50 backdrop-blur-md rounded-lg p-4">
            <DialogTitle className="text-white text-xl font-bold flex items-center gap-2">
              🏛️ AR Virtual Tour - Taj Mahal
              <div className="flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded text-xs">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                LIVE
              </div>
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 p-2"
                onClick={() => {
                  const iframe = document.querySelector('#taj-mahal-tour') as HTMLIFrameElement;
                  if (iframe) {
                    iframe.src = iframe.src; // Reload iframe
                  }
                }}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 p-2"
                onClick={() => setShowVirtualTour(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          {/* AR Tour Content */}
          <div className="relative w-full h-full">
            <iframe
              id="taj-mahal-tour"
              src="https://www.airpano.com/360photo/Taj-Mahal-India/"
              className="w-full h-full border-none"
              allow="fullscreen; gyroscope; accelerometer"
              loading="lazy"
            />
            
            {/* AR-like overlay elements */}
            <div className="absolute top-20 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs animate-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-blue-600" />
                <span className="font-semibold text-sm">AR Information</span>
              </div>
              <p className="text-xs text-gray-700">
                Use your mouse or touch to look around. Click and drag to explore the 360° view of this magnificent monument.
              </p>
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1">Taj Mahal - UNESCO World Heritage Site</h3>
                  <div className="flex items-center gap-4 text-sm text-white/80">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Agra, Uttar Pradesh, India
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Built: 1632-1653 CE
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                    onClick={() => window.open('https://www.airpano.com/360photo/Taj-Mahal-India/', '_blank')}
                  >
                    <Maximize2 className="w-3 h-3 mr-1" />
                    Full Screen
                  </Button>
                  <div className="text-xs text-white/60">Powered by AirPano</div>
                </div>
              </div>
            </div>

            {/* AR-like scanning animation overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-24 h-24 border-2 border-orange-500 rounded-full animate-pulse opacity-50"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-orange-400 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default HeritageOfTheDay;
