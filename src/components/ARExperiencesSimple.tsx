import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, 
  MapPin,
  Target,
  Compass,
  Building,
  PartyPopper,
  AlertCircle,
  CheckCircle,
  RefreshCw
} from 'lucide-react';
import { ARService } from '@/services/arService';
import { ARExperience } from '@/types/game';

interface ARExperiencesSimpleProps {
  userId: string;
}

const ARExperiencesSimple: React.FC<ARExperiencesSimpleProps> = ({ userId }) => {
  const [arExperiences, setArExperiences] = useState<ARExperience[]>([]);
  const [deviceSupported] = useState<boolean>(true); // Mock support
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadARData();
  }, [userId]);

  const loadARData = async () => {
    try {
      setLoading(true);
      
      // Mock user location for demo
      const mockLocation = {
        latitude: 28.6139,
        longitude: 77.2090,
        radius: 1000
      };
      
      const experiences = await ARService.getAvailableARExperiences(userId, 5, mockLocation);
      setArExperiences(experiences);
    } catch (error) {
      console.error('Error loading AR data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartExperience = async (experienceId: string, experienceType: string) => {
    try {
      let result;
      const mockLocation = {
        latitude: 28.6139,
        longitude: 77.2090,
        radius: 1000
      };
      
      switch (experienceType) {
        case 'treasure_hunt':
          result = await ARService.startTreasureHunt(userId, experienceId, mockLocation);
          break;
        case 'monument_builder':
          result = await ARService.getMonumentBlueprint(experienceId);
          break;
        case 'festival_simulator':
          result = await ARService.joinFestivalSimulation(userId, experienceId);
          break;
        default:
          console.log('Unknown experience type');
          return;
      }
      
      if (result) {
        console.log('AR Experience started:', result);
        // You could show a modal or redirect to AR view here
      }
    } catch (error) {
      console.error('Error starting AR experience:', error);
    }
  };

  const getExperienceIcon = (type: string) => {
    switch (type) {
      case 'treasure_hunt': return Compass;
      case 'monument_builder': return Building;
      case 'festival_simulator': return PartyPopper;
      default: return Camera;
    }
  };

  const getExperienceColor = (type: string) => {
    switch (type) {
      case 'treasure_hunt': return 'bg-blue-50 border-blue-200';
      case 'monument_builder': return 'bg-green-50 border-green-200';
      case 'festival_simulator': return 'bg-purple-50 border-purple-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const treasureHunts = arExperiences.filter(exp => exp.type === 'treasure_hunt');
  const monumentBuilders = arExperiences.filter(exp => exp.type === 'monument_builder');
  const festivalSims = arExperiences.filter(exp => exp.type === 'festival_simulator');

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">AR Experiences</h1>
        <p className="text-gray-600">Immersive augmented reality cultural adventures</p>
      </div>

      {/* Device Status */}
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
                  ? 'Your device supports AR experiences. Grant camera permissions when prompted.'
                  : 'Your device may not support all AR features. Some experiences may be limited.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Experiences</TabsTrigger>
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

        {/* All Experiences */}
        <TabsContent value="all" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Available AR Experiences</h2>
            <Button onClick={loadARData} size="sm" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {arExperiences.map((experience) => {
              const IconComponent = getExperienceIcon(experience.type);
              
              return (
                <Card key={experience.id} className={`hover:shadow-lg transition-shadow ${getExperienceColor(experience.type)}`}>
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <IconComponent className="w-5 h-5 text-gray-600" />
                        <h3 className="font-semibold">{experience.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{experience.description}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Type:</span>
                        <Badge variant="outline" className="capitalize">
                          {experience.type.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Difficulty:</span>
                        <span className="capitalize">Level {experience.difficultyLevel}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-600">
                          Location-based experience
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="text-xs text-gray-500 mb-1">Requirements:</div>
                      <div className="text-xs text-gray-600">
                        {experience.requirements.slice(0, 2).join(', ')}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-xs text-gray-500 mb-1">Rewards:</div>
                      <div className="text-xs text-gray-600">
                        {experience.rewards.length} reward{experience.rewards.length !== 1 ? 's' : ''} available
                      </div>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleStartExperience(experience.id, experience.type)}
                      disabled={!deviceSupported || !experience.isActive}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      {experience.isActive ? 'Start AR Experience' : 'Coming Soon'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}

            {arExperiences.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Camera className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No AR Experiences Available</h3>
                <p className="text-gray-500">Check back later for new immersive AR adventures!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Treasure Hunts */}
        <TabsContent value="treasure">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {treasureHunts.map((hunt) => (
              <Card key={hunt.id} className="hover:shadow-lg transition-shadow bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Compass className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold">{hunt.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{hunt.description}</p>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleStartExperience(hunt.id, hunt.type)}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Start Treasure Hunt
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {treasureHunts.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Compass className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Treasure Hunts Available</h3>
                <p className="text-gray-500">AR treasure hunting adventures coming soon!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Monument Builders */}
        <TabsContent value="monuments">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monumentBuilders.map((builder) => (
              <Card key={builder.id} className="hover:shadow-lg transition-shadow bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Building className="w-5 h-5 text-green-600" />
                      <h3 className="font-semibold">{builder.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{builder.description}</p>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleStartExperience(builder.id, builder.type)}
                  >
                    <Building className="w-4 h-4 mr-2" />
                    Start Building
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {monumentBuilders.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Building className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Monument Builders Available</h3>
                <p className="text-gray-500">AR monument building experiences coming soon!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Festival Simulators */}
        <TabsContent value="festivals">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {festivalSims.map((festival) => (
              <Card key={festival.id} className="hover:shadow-lg transition-shadow bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <PartyPopper className="w-5 h-5 text-purple-600" />
                      <h3 className="font-semibold">{festival.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{festival.description}</p>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleStartExperience(festival.id, festival.type)}
                  >
                    <PartyPopper className="w-4 h-4 mr-2" />
                    Join Festival
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {festivalSims.length === 0 && (
              <div className="col-span-full text-center py-8">
                <PartyPopper className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Festival Simulators Available</h3>
                <p className="text-gray-500">AR festival experiences coming soon!</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ARExperiencesSimple;