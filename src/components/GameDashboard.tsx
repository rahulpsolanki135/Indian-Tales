import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Star, 
  Target, 
  Users, 
  Map, 
  Gamepad2,
  Crown,
  Coins,
  Clock,
  Award,
  TrendingUp
} from 'lucide-react';
import { CharacterService } from '@/services/characterService';
import { QuestService } from '@/services/questService';
import { CollectionService } from '@/services/collectionService';
import { MultiplayerService } from '@/services/multiplayerService';

interface GameDashboardProps {
  userId: string;
}

const GameDashboard: React.FC<GameDashboardProps> = ({ userId }) => {
  const [characterStats, setCharacterStats] = useState<any>(null);
  const [activeQuests, setActiveQuests] = useState<any[]>([]);
  const [collectionStats, setCollectionStats] = useState<any>(null);
  const [multiplayerStats, setMultiplayerStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGameData();
  }, [userId]);

  const loadGameData = async () => {
    try {
      setLoading(true);
      
      // Load character stats
      const stats = await CharacterService.getCharacterStats(userId);
      setCharacterStats(stats);

      // Load active quests
      const quests = await QuestService.getActiveQuests(userId);
      setActiveQuests(quests);

      // Load collection stats
      const collection = await CollectionService.getCollectionStats(userId);
      setCollectionStats(collection);

      // Load multiplayer stats
      const multiplayer = await MultiplayerService.getMultiplayerStats();
      setMultiplayerStats(multiplayer);

    } catch (error) {
      console.error('Error loading game data:', error);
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
    <div className="container mx-auto p-6 space-y-6">
      {/* Character Overview */}
      <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-orange-500" />
            Character Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          {characterStats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{characterStats.level}</div>
                <div className="text-sm text-gray-600">Level</div>
                <Badge variant="secondary" className="mt-1">{characterStats.title}</Badge>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{characterStats.xp.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total XP</div>
                <div className="text-xs text-gray-500 mt-1">
                  {characterStats.xpToNextLevel} XP to next level
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{characterStats.allocatedSkillPoints}</div>
                <div className="text-sm text-gray-600">Skill Points</div>
                <div className="text-xs text-gray-500 mt-1">
                  {characterStats.totalSkillPoints - characterStats.allocatedSkillPoints} available
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{Math.floor(characterStats.totalPlayTime / 60)}h</div>
                <div className="text-sm text-gray-600">Play Time</div>
                <div className="text-xs text-gray-500 mt-1">
                  {characterStats.joinedDaysAgo} days ago
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="quests" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="quests" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Quests
          </TabsTrigger>
          <TabsTrigger value="collection" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Collection
          </TabsTrigger>
          <TabsTrigger value="multiplayer" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Multiplayer
          </TabsTrigger>
          <TabsTrigger value="leaderboard" className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Leaderboard
          </TabsTrigger>
          <TabsTrigger value="ar" className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4" />
            AR Experiences
          </TabsTrigger>
        </TabsList>

        {/* Active Quests Tab */}
        <TabsContent value="quests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Active Quests ({activeQuests.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeQuests.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No active quests. Start exploring to discover new adventures!</p>
                  <Button className="mt-4" onClick={() => window.location.href = '/heritage'}>
                    Explore Heritage Sites
                  </Button>
                </div>
              ) : (
                activeQuests.map((quest) => (
                  <div key={quest.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{quest.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{quest.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge variant={quest.difficulty === 'easy' ? 'default' : quest.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                            {quest.difficulty}
                          </Badge>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {quest.estimatedTime} min
                          </span>
                          {quest.location && (
                            <span className="text-sm text-gray-500 flex items-center gap-1">
                              <Map className="w-4 h-4" />
                              {quest.location}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <div className="text-2xl font-bold text-green-600">{quest.progress}%</div>
                        <Progress value={quest.progress} className="w-24 mt-2" />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Collection Tab */}
        <TabsContent value="collection" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Heritage Stamps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-blue-600">
                    {collectionStats?.totalStamps || 0}
                  </div>
                  <Badge variant="outline">Collected</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Festival Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-purple-600">
                    {collectionStats?.totalBadges || 0}
                  </div>
                  <Badge variant="outline">Earned</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Artifacts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-amber-600">
                    {collectionStats?.totalArtifacts || 0}
                  </div>
                  <Badge variant="outline">Discovered</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Collection Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span>Overall Completion</span>
                    <span className="font-bold">{collectionStats?.completionPercentage || 0}%</span>
                  </div>
                  <Progress value={collectionStats?.completionPercentage || 0} />
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="text-center">
                    <div className="text-yellow-600 font-bold">{collectionStats?.rareItems || 0}</div>
                    <div className="text-sm text-gray-600">Rare Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-purple-600 font-bold">{collectionStats?.epicItems || 0}</div>
                    <div className="text-sm text-gray-600">Epic Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-orange-600 font-bold">{collectionStats?.legendaryItems || 0}</div>
                    <div className="text-sm text-gray-600">Legendary Items</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Multiplayer Tab */}
        <TabsContent value="multiplayer" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Heritage Duels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Active Duels</span>
                    <span className="font-bold">{multiplayerStats?.activeDuels || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed Duels</span>
                    <span className="font-bold">{multiplayerStats?.completedDuels || 0}</span>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Challenge Player
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Co-op Expeditions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Available Expeditions</span>
                    <span className="font-bold">{multiplayerStats?.availableExpeditions || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed Expeditions</span>
                    <span className="font-bold">{multiplayerStats?.completedExpeditions || 0}</span>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Join Expedition
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5" />
                Guild System
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">Join a guild to compete with other states!</p>
                <div className="flex gap-2 justify-center">
                  <Button variant="outline">Join Guild</Button>
                  <Button>Create Guild</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leaderboard Tab */}
        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Global Leaderboards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Trophy className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">Compete with players nationwide!</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Badge variant="outline">XP Rankings</Badge>
                  <Badge variant="outline">Quest Masters</Badge>
                  <Badge variant="outline">Collectors</Badge>
                  <Badge variant="outline">Duel Champions</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AR Experiences Tab */}
        <TabsContent value="ar" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Treasure Hunts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Gamepad2 className="w-8 h-8 text-green-500" />
                  <Button variant="outline" size="sm">Explore</Button>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Find hidden treasures using AR technology
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Monument Builder</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Crown className="w-8 h-8 text-purple-500" />
                  <Button variant="outline" size="sm">Build</Button>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Reconstruct ancient monuments in AR
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Festival Simulator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Star className="w-8 h-8 text-orange-500" />
                  <Button variant="outline" size="sm">Celebrate</Button>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Experience festivals through AR
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GameDashboard;