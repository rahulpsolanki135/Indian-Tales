import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScanEye, Smartphone, Headphones, Globe, Camera, MapPin, Calendar, Star } from "lucide-react";
import Cities from "@/components/Cities";

const ARVR = () => {
  const features = [
    {
      icon: ScanEye,
      title: "Immersive AR/VR",
      description: "Experience Indian heritage through cutting-edge augmented and virtual reality technology."
    },
    {
      icon: Smartphone,
      title: "Mobile Compatible",
      description: "Access AR experiences directly from your smartphone without additional hardware."
    },
    {
      icon: Headphones,
      title: "Audio Guides",
      description: "Professional narration and authentic sounds enhance your virtual journey."
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Explore India's cultural treasures from anywhere in the world."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header Section */}
      <div className="pt-20 pb-12 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <ScanEye className="w-4 h-4" />
            AR/VR Experiences
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Immersive Indian
            <span className="text-primary block">Heritage</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Step into India's rich cultural heritage through cutting-edge Augmented Reality and Virtual Reality experiences. 
            Explore monuments, festivals, and traditions like never before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Camera className="w-5 h-5 mr-2" />
              Start AR Experience
            </Button>
            <Button size="lg" variant="outline">
              <Headphones className="w-5 h-5 mr-2" />
              VR Gallery
            </Button>
          </div>
        </div>
      </div>

      {/* Virtual Tours Section */}
      <Cities />

      {/* Features Section */}
      <div className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose AR/VR Heritage?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technology Info Section */}
      <div className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Technology Requirements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card p-6 rounded-lg border">
                <Smartphone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Mobile AR</h3>
                <p className="text-muted-foreground">
                  Works on iOS 12+ and Android 8.0+ devices with ARCore/ARKit support.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border">
                <Headphones className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">VR Headsets</h3>
                <p className="text-muted-foreground">
                  Compatible with Oculus, HTC Vive, and other WebVR supported devices.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border">
                <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Web Browser</h3>
                <p className="text-muted-foreground">
                  Access basic 360° experiences directly through modern web browsers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-4 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start your immersive journey through India's cultural heritage with our AR/VR experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <ScanEye className="w-5 h-5 mr-2" />
              Get Started
            </Button>
            <Button size="lg" variant="outline">
              <MapPin className="w-5 h-5 mr-2" />
              View All Locations
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARVR;