import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Camera, 
  Map, 
  Trophy, 
  Star,
  MapPin,
  Clock,
  Target,
  Compass,
  Building,
  PartyPopper,
  Zap,
  AlertCircle,
  CheckCircle,
  Play,
  Pause,
  RefreshCw
} from 'lucide-react';
import { ARService } from '@/services/api';
import { ARExperience } from '@/types/game';
import { useToast } from '@/hooks/use-toast';

interface ARExperiencesProps {
  userId: string;
}

const ARExperiences: React.FC<ARExperiencesProps> = ({ userId }) => {
  const { toast } = useToast();
  const [treasureHunts, setTreasureHunts] = useState<ARExperience[]>([]);
  const [monumentBuilders, setMonumentBuilders] = useState<ARExperience[]>([]);
  const [festivalSims, setFestivalSims] = useState<ARExperience[]>([]);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [deviceSupported, setDeviceSupported] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [activeExperience, setActiveExperience] = useState<ARExperience | null>(null);

  const loadARData = useCallback(async () => {
    try {
      setLoading(true);
      
      const locationCoords = userLocation ? {
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        radius: 1000
      } : undefined;
      
      const experiences = await ARService.getAvailableARExperiences(userId, 5, locationCoords);
      
      const hunts = experiences.filter(exp => exp.type === 'treasure_hunt');
      const builders = experiences.filter(exp => exp.type === 'monument_builder');
      const festivals = experiences.filter(exp => exp.type === 'festival_simulator');

      setTreasureHunts(hunts);
      setMonumentBuilders(builders);
      setFestivalSims(festivals);
    } catch (error) {
      console.error('Error loading AR data:', error);
    } finally {
      setLoading(false);
    }
  }, [userId, userLocation]);

  useEffect(() => {
    loadARData();
    checkDeviceSupport();
    getCurrentLocation();
  }, [loadARData]);

  const checkDeviceSupport = async () => {
    try {
      // Mock device support check
      setDeviceSupported(true);
    } catch (error) {
      console.error('Error checking device support:', error);
      setDeviceSupported(false);
    }
  };

  const getCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleStartTreasureHunt = async (huntId: string) => {
    try {
      if (!userLocation) {
        toast({ title: "Location Required", description: "Location access is required for treasure hunts" });
        return;
      }
      const geoLocation = {
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        lat: userLocation.lat,
        lng: userLocation.lng,
        radius: 100
      };
      const experience = await ARService.startTreasureHunt(userId, huntId, geoLocation);
      if (experience.started) {
        // Create a compatible AR experience object
        const arExperience: ARExperience = {
          id: huntId,
          type: 'treasure_hunt',
          name: 'Treasure Hunt',
          description: 'AR treasure hunting experience',
          isActive: true,
          difficultyLevel: 1,
          requirements: [],
          rewards: [],
          status: 'active'
        };
        setActiveExperience(arExperience);
      }
    } catch (error) {
      console.error('Error starting treasure hunt:', error);
    }
  };

  const handleStartMonumentBuilder = async (builderId: string) => {
    try {
      const experience = await ARService.startMonumentBuilder(userId, builderId);
      if (experience.started) {
        // Create a compatible AR experience object
        const arExperience: ARExperience = {
          id: builderId,
          type: 'monument_builder',
          name: 'Monument Builder',
          description: 'AR monument building experience',
          isActive: true,
          difficultyLevel: 1,
          requirements: [],
          rewards: [],
          status: 'in_progress'
        };
        setActiveExperience(arExperience);
      }
    } catch (error) {
      console.error('Error starting monument builder:', error);
    }
  };

  const handleJoinFestivalSimulation = async (festivalId: string) => {
    try {
      const experience = await ARService.joinFestivalSimulation(userId, festivalId);
      if (experience.joined) {
        // Create a compatible AR experience object
        const arExperience: ARExperience = {
          id: festivalId,
          type: 'festival_simulator',
          name: 'Festival Simulation',
          description: 'AR festival simulation experience',
          isActive: true,
          difficultyLevel: 1,
          requirements: [],
          rewards: [],
          status: 'active'
        };
        setActiveExperience(arExperience);
      }
    } catch (error) {
      console.error('Error joining festival simulation:', error);
    }
  };

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-300';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'locked': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">AR Experiences</h1>
        <p className="text-gray-600">Immersive augmented reality adventures</p>
      </div>

      {/* Device Compatibility Alert */}
      <Card className={`mb-6 ${deviceSupported ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            {deviceSupported ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <AlertCircle className="w-6 h-6 text-red-600" />
            )}
            <div>
              <h3 className="font-semibold">
                {deviceSupported ? 'AR Ready!' : 'AR Not Supported'}
              </h3>
              <p className="text-sm text-gray-600">
                {deviceSupported 
                  ? 'Your device supports AR experiences. Make sure to grant camera permissions.'
                  : 'Your device does not support AR features. Some experiences may be limited.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Status */}
      {userLocation && (
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="font-semibold">Location Enabled</h3>
                <p className="text-sm text-gray-600">
                  Location-based experiences are available near you
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="treasure" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="treasure" className="flex items-center gap-2">
            <Compass className="w-4 h-4" />
            Treasure Hunts
          </TabsTrigger>
          <TabsTrigger value="monuments" className="flex items-center gap-2">
            <Building className="w-4 h-4" />
            Monument Builder
          </TabsTrigger>
          <TabsTrigger value="festivals" className="flex items-center gap-2">
            <PartyPopper className="w-4 h-4" />
            Festival Simulator
          </TabsTrigger>
        </TabsList>

        {/* Treasure Hunts */}
        <TabsContent value="treasure" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Available Treasure Hunts</h2>
            <Button onClick={loadARData} size="sm" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {treasureHunts.map((hunt) => {
              const distance = userLocation 
                ? calculateDistance(userLocation.lat, userLocation.lng, hunt.location.lat, hunt.location.lng)
                : null;
              
              return (
                <Card key={hunt.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{hunt.name}</h3>
                        <Badge className={getStatusColor(hunt.status)}>
                          {hunt.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{hunt.description}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Region:</span>
                        <span>{hunt.region}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Difficulty:</span>
                        <span className="capitalize">{hunt.difficulty}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Treasures:</span>
                        <span>{hunt.treasuresFound}/{hunt.totalTreasures}</span>
                      </div>
                      {distance && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Distance:</span>
                          <span>{distance.toFixed(1)} km away</span>
                        </div>
                      )}
                    </div>
                    
                    {hunt.status === 'active' && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>{Math.round((hunt.treasuresFound / hunt.totalTreasures) * 100)}%</span>
                        </div>
                        <Progress value={(hunt.treasuresFound / hunt.totalTreasures) * 100} className="h-2" />
                      </div>
                    )}
                    
                    <Button 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleStartTreasureHunt(hunt.id)}
                      disabled={!deviceSupported || hunt.status === 'locked'}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      {hunt.status === 'active' ? 'Continue Hunt' : 'Start Hunt'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}

            {treasureHunts.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Compass className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Treasure Hunts Available</h3>
                <p className="text-gray-500">Check back later for new AR treasure hunting adventures!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Monument Builder */}
        <TabsContent value="monuments" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Monument Building Projects</h2>
            <Button onClick={loadARData} size="sm" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monumentBuilders.map((builder) => (
              <Card key={builder.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{builder.monumentName}</h3>
                      <Badge className={getStatusColor(builder.status)}>
                        {builder.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{builder.description}</p>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Period:</span>
                      <span>{builder.historicalPeriod}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Complexity:</span>
                      <span className="capitalize">{builder.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Components:</span>
                      <span>{builder.completedComponents}/{builder.totalComponents}</span>
                    </div>
                  </div>
                  
                  {builder.status === 'in_progress' && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span>Building Progress</span>
                        <span>{Math.round((builder.completedComponents / builder.totalComponents) * 100)}%</span>
                      </div>
                      <Progress value={(builder.completedComponents / builder.totalComponents) * 100} className="h-2" />
                    </div>
                  )}
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleStartMonumentBuilder(builder.id)}
                    disabled={!deviceSupported || builder.status === 'locked'}
                  >
                    <Building className="w-4 h-4 mr-2" />
                    {builder.status === 'in_progress' ? 'Continue Building' : 'Start Project'}
                  </Button>
                </CardContent>
              </Card>
            ))}

            {monumentBuilders.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Building className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Building Projects Available</h3>
                <p className="text-gray-500">Monument building experiences will be available soon!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Festival Simulator */}
        <TabsContent value="festivals" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Festival Simulations</h2>
            <Button onClick={loadARData} size="sm" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {festivalSims.map((festival) => (
              <Card key={festival.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{festival.festivalName}</h3>
                      <Badge className={getStatusColor(festival.isActive ? 'active' : 'available')}>
                        {festival.isActive ? 'Live' : 'Available'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{festival.description}</p>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Region:</span>
                      <span>{festival.region}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Duration:</span>
                      <span>{festival.duration} minutes</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Participants:</span>
                      <span>{festival.currentParticipants}/{festival.maxParticipants}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Activities:</span>
                      <span>{festival.activities.length} experiences</span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-1">Festival Activities:</div>
                    <div className="flex flex-wrap gap-1">
                      {festival.activities.slice(0, 3).map((activity, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {activity}
                        </Badge>
                      ))}
                      {festival.activities.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{festival.activities.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleJoinFestivalSimulation(festival.id)}
                    disabled={!deviceSupported || festival.currentParticipants >= festival.maxParticipants}
                  >
                    <PartyPopper className="w-4 h-4 mr-2" />
                    {festival.currentParticipants >= festival.maxParticipants ? 'Full' : 'Join Festival'}
                  </Button>
                </CardContent>
              </Card>
            ))}

            {festivalSims.length === 0 && (
              <div className="col-span-full text-center py-8">
                <PartyPopper className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Festival Simulations Available</h3>
                <p className="text-gray-500">Festival AR experiences will be available during special events!</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Active Experience Modal */}
      {activeExperience && (
        <Dialog open={!!activeExperience} onOpenChange={() => setActiveExperience(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>AR Experience Active</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Camera className="w-8 h-8 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">Experience Started!</h3>
                    <p className="text-sm text-green-700">
                      Your AR experience is now active. Use your device's camera to interact with the virtual elements.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-gray-600 mb-4">Experience ID: {activeExperience.id}</p>
                <Button onClick={() => setActiveExperience(null)}>
                  Continue in AR View
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default ARExperiences;