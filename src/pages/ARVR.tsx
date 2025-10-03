import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScanEye, Smartphone, Headphones, Globe, Camera, MapPin, Calendar, Star, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { Cities } from "@/components/heritage";

const ARVR = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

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
      {/* Hero Section with Background */}
      <div className="relative pt-20 pb-12 px-4 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/heritage/fatehpur-sikri.jpg" 
            alt="Heritage Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80" />
        </div>
        
        {/* Content */}
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
            <ScanEye className="w-4 h-4" />
            {t('arvr.arvrExperiences')}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            {t('arvr.immersiveHeritage')}
            <span className="text-primary block">{t('nav.heritage')}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            {t('arvr.experienceHeritage')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={handleARExperience}
            >
              <Camera className="w-5 h-5 mr-2" />
              {t('arvr.startAR')}
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border-white/20 hover:border-white/30"
              onClick={handleVRGallery}
            >
              <Headphones className="w-5 h-5 mr-2" />
              {t('arvr.virtualTour')}
            </Button>
          </div>
        </div>
      </div>

      {/* AR/VR Experience Showcase */}
      <div className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('arvr.arvrExperiences')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('arvr.experienceHeritage')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* AR Experience 1 */}
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src="/assets/heritage/agra-fort.jpg" 
                  alt="Agra Fort AR Experience" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
                <Badge className="absolute top-3 left-3 bg-primary/90 text-white">
                  <ScanEye className="w-3 h-3 mr-1" />
                  AR Experience
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">Agra Fort</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Explore the magnificent Mughal architecture in augmented reality
                </p>
                <Button 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    toast({
                      title: "Agra Fort AR",
                      description: "Launching AR experience for Agra Fort...",
                    });
                  }}
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Start AR Tour
                </Button>
              </CardContent>
            </Card>

            {/* VR Experience 2 */}
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src="/assets/heritage/ajanta-caves.jpg" 
                  alt="Ajanta Caves VR Experience" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
                <Badge className="absolute top-3 left-3 bg-blue-600/90 text-white">
                  <Headphones className="w-3 h-3 mr-1" />
                  VR Experience
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">Ajanta Caves</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Virtual journey through ancient Buddhist cave paintings and sculptures
                </p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    toast({
                      title: "Ajanta Caves VR",
                      description: "Loading immersive VR experience...",
                    });
                  }}
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Enter VR World
                </Button>
              </CardContent>
            </Card>

            {/* AR Experience 3 */}
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src="/assets/heritage/sun-temple.jpg" 
                  alt="Sun Temple AR Experience" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
                <Badge className="absolute top-3 left-3 bg-primary/90 text-white">
                  <ScanEye className="w-3 h-3 mr-1" />
                  AR Experience
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">Sun Temple</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Interactive AR exploration of Konark's architectural marvel
                </p>
                <Button 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    toast({
                      title: "Sun Temple AR",
                      description: "Preparing AR visualization of Sun Temple...",
                    });
                  }}
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Launch AR
                </Button>
              </CardContent>
            </Card>

            {/* VR Experience 4 */}
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src="/assets/heritage/ellora-caves.jpg" 
                  alt="Ellora Caves VR Experience" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
                <Badge className="absolute top-3 left-3 bg-blue-600/90 text-white">
                  <Headphones className="w-3 h-3 mr-1" />
                  VR Experience
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">Ellora Caves</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  360° VR tour of the rock-cut temple complex and sculptures
                </p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    toast({
                      title: "Ellora Caves VR",
                      description: "Initializing 360° VR cave exploration...",
                    });
                  }}
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Start VR Tour
                </Button>
              </CardContent>
            </Card>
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