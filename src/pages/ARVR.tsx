import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScanEye, Smartphone, Headphones, Globe, Camera, MapPin, Calendar, Star, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Cities from "@/components/Cities";

const ARVR = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleARExperience = () => {
    toast({
      title: "AR Experience Launching!",
      description: "Opening AR camera... Make sure to allow camera permissions.",
    });
    // In a real app, this would launch AR experience
    setTimeout(() => {
      toast({
        title: "AR Ready!",
        description: "Point your camera at heritage sites for interactive experiences.",
      });
    }, 2000);
  };

  const handleVRGallery = () => {
    navigate('/gallery');
    toast({
      title: "Virtual Gallery",
      description: "Explore our immersive heritage gallery.",
    });
  };

  const handleGetStarted = () => {
    navigate('/heritage');
    toast({
      title: "Heritage Journey Begins!",
      description: "Start exploring India's magnificent heritage sites.",
    });
  };

  const handleViewLocations = () => {
    navigate('/states');
    toast({
      title: "Exploring India",
      description: "Browse heritage locations across all states.",
    });
  };

  const features = [
    {
      icon: ScanEye,
      title: "Immersive AR/VR",
      description: "Experience Indian heritage through cutting-edge augmented and virtual reality technology.",
      action: () => {
        toast({
          title: "AR/VR Technology",
          description: "Our immersive experiences use the latest AR/VR technology for authentic heritage exploration.",
        });
      }
    },
    {
      icon: Smartphone,
      title: "Mobile Compatible",
      description: "Access AR experiences directly from your smartphone without additional hardware.",
      action: () => {
        toast({
          title: "Mobile AR Ready",
          description: "Compatible with iOS 12+ and Android 8.0+ devices. No additional hardware needed!",
        });
      }
    },
    {
      icon: Headphones,
      title: "Audio Guides",
      description: "Professional narration and authentic sounds enhance your virtual journey.",
      action: () => {
        toast({
          title: "Audio Experience",
          description: "Expert narration in multiple languages brings heritage sites to life.",
        });
      }
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Explore India's cultural treasures from anywhere in the world.",
      action: () => {
        toast({
          title: "Worldwide Access",
          description: "Experience Indian heritage from anywhere with just an internet connection.",
        });
      }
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
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90"
              onClick={handleARExperience}
            >
              <Camera className="w-5 h-5 mr-2" />
              Start AR Experience
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleVRGallery}
            >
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
              <div 
                key={index} 
                className="text-center group cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={feature.action}
              >
                <div className="w-16 h-16 bg-primary/10 group-hover:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">{feature.description}</p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                    Learn More <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
                </div>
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
              <div 
                className="bg-card p-6 rounded-lg border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  toast({
                    title: "Mobile AR Requirements",
                    description: "iOS 12+ with ARKit or Android 8.0+ with ARCore support required.",
                  });
                }}
              >
                <Smartphone className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">Mobile AR</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Works on iOS 12+ and Android 8.0+ devices with ARCore/ARKit support.
                </p>
                <Button variant="ghost" size="sm" className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Check Compatibility
                </Button>
              </div>
              <div 
                className="bg-card p-6 rounded-lg border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  toast({
                    title: "VR Headset Support",
                    description: "Compatible with Oculus, HTC Vive, PlayStation VR, and WebVR devices.",
                  });
                }}
              >
                <Headphones className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">VR Headsets</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Compatible with Oculus, HTC Vive, and other WebVR supported devices.
                </p>
                <Button variant="ghost" size="sm" className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Supported Devices
                </Button>
              </div>
              <div 
                className="bg-card p-6 rounded-lg border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  window.open('https://webvr.info/', '_blank');
                  toast({
                    title: "Web Browser VR",
                    description: "Opening WebVR compatibility guide in new tab.",
                  });
                }}
              >
                <Globe className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">Web Browser</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  Access basic 360° experiences directly through modern web browsers.
                </p>
                <Button variant="ghost" size="sm" className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Test Browser <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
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
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90"
              onClick={handleGetStarted}
            >
              <ScanEye className="w-5 h-5 mr-2" />
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleViewLocations}
            >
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