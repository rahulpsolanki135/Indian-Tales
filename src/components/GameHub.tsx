import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Gamepad2, 
  ScrollText, 
  User, 
  Gem, 
  Users, 
  Trophy, 
  Camera,
  Star,
  Clock,
  Target,
  Crown
} from 'lucide-react';

// Import all game components
import GameDashboard from './GameDashboard';
import QuestLog from './QuestLog';
import CharacterProfile from './CharacterProfile';
import CollectionGallery from './CollectionGallery';
import MultiplayerHub from './MultiplayerHub';
import GameLeaderboard from './GameLeaderboard';
import ARExperiencesSimple from './ARExperiencesSimple';

// Import services for quick stats
import { QuestService } from '@/services/questService';
import { CharacterService } from '@/services/characterService';
import { CollectionService } from '@/services/collectionService';

interface GameHubProps {
  userId?: string;
}

const GameHub: React.FC<GameHubProps> = ({ userId = 'demo-user' }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [quickStats, setQuickStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuickStats();
  }, [userId]);

  const loadQuickStats = async () => {
    try {
      setLoading(true);
      
      const [
        character,
        quests,
        collections
      ] = await Promise.all([
        CharacterService.getCharacterProfile(userId),
        QuestService.getActiveQuests(userId),
        CollectionService.getCollectionStats(userId)
      ]);

      setQuickStats({
        character,
        activeQuests: quests.length,
        collections
      });
    } catch (error) {
      console.error('Error loading quick stats:', error);
    } finally {
      setLoading(false);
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
      {/* Game Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full">
            <Gamepad2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Indian Heritage Gaming Hub</h1>
            <p className="text-gray-600">Your cultural exploration adventure center</p>
          </div>
        </div>

        {/* Quick Stats Bar */}
        {quickStats && (
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <User className="w-5 h-5 text-blue-600 mr-1" />
                    <span className="text-xl font-bold text-blue-700">
                      {quickStats.character?.level || 1}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">Level</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Star className="w-5 h-5 text-yellow-600 mr-1" />
                    <span className="text-xl font-bold text-yellow-700">
                      {quickStats.character?.xp?.toLocaleString() || 0}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">XP</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Target className="w-5 h-5 text-green-600 mr-1" />
                    <span className="text-xl font-bold text-green-700">
                      {quickStats.activeQuests}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">Active Quests</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Gem className="w-5 h-5 text-purple-600 mr-1" />
                    <span className="text-xl font-bold text-purple-700">
                      {quickStats.collections?.totalItems || 0}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">Collections</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Crown className="w-5 h-5 text-orange-600 mr-1" />
                    <span className="text-xl font-bold text-orange-700">
                      {quickStats.character?.title || 'Explorer'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">Title</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Game Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 mb-6">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          
          <TabsTrigger value="quests" className="flex items-center gap-2">
            <ScrollText className="w-4 h-4" />
            <span className="hidden sm:inline">Quests</span>
          </TabsTrigger>
          
          <TabsTrigger value="character" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Character</span>
          </TabsTrigger>
          
          <TabsTrigger value="collections" className="flex items-center gap-2">
            <Gem className="w-4 h-4" />
            <span className="hidden sm:inline">Collections</span>
          </TabsTrigger>
          
          <TabsTrigger value="multiplayer" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Multiplayer</span>
          </TabsTrigger>
          
          <TabsTrigger value="leaderboard" className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            <span className="hidden sm:inline">Leaderboard</span>
          </TabsTrigger>
          
          <TabsTrigger value="ar" className="flex items-center gap-2">
            <Camera className="w-4 h-4" />
            <span className="hidden sm:inline">AR</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab Contents */}
        <TabsContent value="dashboard" className="mt-0">
          <GameDashboard userId={userId} />
        </TabsContent>

        <TabsContent value="quests" className="mt-0">
          <QuestLog userId={userId} />
        </TabsContent>

        <TabsContent value="character" className="mt-0">
          <CharacterProfile userId={userId} />
        </TabsContent>

        <TabsContent value="collections" className="mt-0">
          <CollectionGallery userId={userId} />
        </TabsContent>

        <TabsContent value="multiplayer" className="mt-0">
          <MultiplayerHub userId={userId} />
        </TabsContent>

        <TabsContent value="leaderboard" className="mt-0">
          <GameLeaderboard userId={userId} />
        </TabsContent>

        <TabsContent value="ar" className="mt-0">
          <ARExperiencesSimple userId={userId} />
        </TabsContent>
      </Tabs>

      {/* Quick Actions Footer */}
      <Card className="mt-6 bg-gradient-to-r from-gray-50 to-slate-100 border-gray-200">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setActiveTab('quests')}
              className="flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              New Quest
            </Button>
            
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setActiveTab('collections')}
              className="flex items-center gap-2"
            >
              <Gem className="w-4 h-4" />
              View Collections
            </Button>
            
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setActiveTab('multiplayer')}
              className="flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              Challenge Friend
            </Button>
            
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setActiveTab('ar')}
              className="flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              AR Experience
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {/* Example achievement notification - you could make this dynamic */}
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-slide-in-right opacity-0 hidden">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-medium">Quest Completed!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHub;