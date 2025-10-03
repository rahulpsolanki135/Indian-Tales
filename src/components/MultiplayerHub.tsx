import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Swords, 
  Users, 
  Trophy, 
  Crown,
  Shield,
  Star,
  Clock,
  MapPin,
  Search,
  Plus,
  Sword,
  Flag,
  Target,
  Zap,
  UserPlus,
  Settings
} from 'lucide-react';
import { MultiplayerService } from '@/services/multiplayerService';
import { CharacterService } from '@/services/characterService';
import { 
  HeritageDuel, 
  CoopExpedition, 
  Guild, 
  LeaderboardEntry
} from '@/types/game';

interface MultiplayerHubProps {
  userId: string;
}

const MultiplayerHub: React.FC<MultiplayerHubProps> = ({ userId }) => {
  const [activeDuels, setActiveDuels] = useState<HeritageDuel[]>([]);
  const [availableExpeditions, setAvailableExpeditions] = useState<CoopExpedition[]>([]);
  const [userGuild, setUserGuild] = useState<Guild | null>(null);
  const [availableGuilds, setAvailableGuilds] = useState<Guild[]>([]);
  const [leaderboards, setLeaderboards] = useState<LeaderboardEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    loadMultiplayerData();
  }, [userId]);

  const loadMultiplayerData = async () => {
    try {
      setLoading(true);
      
      const [
        duels,
        expeditions,
        guild,
        guilds,
        leaderboard,
        profile
      ] = await Promise.all([
        MultiplayerService.getActiveDuels(userId),
        MultiplayerService.getAvailableExpeditions(),
        MultiplayerService.getUserGuild(userId),
        MultiplayerService.getAvailableGuilds(),
        MultiplayerService.getLeaderboard('general', 'weekly'),
        CharacterService.getCharacterProfile(userId)
      ]);

      setActiveDuels(duels);
      setAvailableExpeditions(expeditions);
      setUserGuild(guild?.guild || null);
      setAvailableGuilds(guilds);
      setLeaderboards(leaderboard?.entries || []);
      setUserProfile(profile);
    } catch (error) {
      console.error('Error loading multiplayer data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChallengeDuel = async (opponentId: string, topic: string) => {
    try {
      const success = await MultiplayerService.challengePlayer(userId, opponentId, topic);
      if (success) {
        await loadMultiplayerData();
      }
    } catch (error) {
      console.error('Error challenging player:', error);
    }
  };

  const handleJoinExpedition = async (expeditionId: string) => {
    try {
      const success = await MultiplayerService.joinExpedition(userId, expeditionId);
      if (success) {
        await loadMultiplayerData();
      }
    } catch (error) {
      console.error('Error joining expedition:', error);
    }
  };

  const handleJoinGuild = async (guildId: string) => {
    try {
      const success = await MultiplayerService.joinGuild(userId, guildId);
      if (success) {
        await loadMultiplayerData();
      }
    } catch (error) {
      console.error('Error joining guild:', error);
    }
  };

  const handleCreateGuild = async (name: string, description: string) => {
    try {
      const success = await MultiplayerService.createGuild(userId, name, description, 'general');
      if (success) {
        await loadMultiplayerData();
      }
    } catch (error) {
      console.error('Error creating guild:', error);
    }
  };

  const getDuelStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-300';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getExpeditionDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'hard': return 'text-red-600';
      default: return 'text-gray-600';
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
        <h1 className="text-3xl font-bold mb-2">Multiplayer Hub</h1>
        <p className="text-gray-600">Challenge friends, join expeditions, and compete on leaderboards</p>
      </div>

      {/* User Status */}
      {userProfile && (
        <Card className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 border-2 border-purple-300">
                <AvatarFallback>{userProfile.title.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl font-bold">{userProfile.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Level {userProfile.level}</span>
                  <span>{userProfile.xp.toLocaleString()} XP</span>
                  {userGuild && (
                    <div className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span>{userGuild.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="duels" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="duels" className="flex items-center gap-2">
            <Swords className="w-4 h-4" />
            Heritage Duels
          </TabsTrigger>
          <TabsTrigger value="expeditions" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Expeditions
          </TabsTrigger>
          <TabsTrigger value="guilds" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Guilds
          </TabsTrigger>
          <TabsTrigger value="leaderboards" className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Leaderboards
          </TabsTrigger>
        </TabsList>

        {/* Heritage Duels */}
        <TabsContent value="duels" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Active Duels</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Sword className="w-4 h-4" />
                  Challenge Player
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Challenge Another Player</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Opponent Username</label>
                    <Input placeholder="Enter username..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Duel Topic</label>
                    <select className="w-full px-3 py-2 border rounded-md">
                      <option value="ancient_monuments">Ancient Monuments</option>
                      <option value="classical_music">Classical Music</option>
                      <option value="traditional_dance">Traditional Dance</option>
                      <option value="regional_cuisine">Regional Cuisine</option>
                      <option value="festivals">Festivals</option>
                    </select>
                  </div>
                  <Button className="w-full">Send Challenge</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeDuels.map((duel) => (
              <Card key={duel.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className={getDuelStatusColor(duel.status)}>
                      {duel.status}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {Math.floor((Date.now() - new Date(duel.startedAt).getTime()) / (1000 * 60))}m ago
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-sm">{duel.category}</h3>
                      <p className="text-xs text-gray-600">vs {duel.player1Id === userId ? duel.player2Id : duel.player1Id}</p>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <div className="text-center">
                        <div className="font-medium">{duel.player1Answers.length}</div>
                        <div className="text-xs text-gray-500">You</div>
                      </div>
                      <div className="flex items-center">
                        <Swords className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{duel.player2Answers.length}</div>
                        <div className="text-xs text-gray-500">Opponent</div>
                      </div>
                    </div>
                    
                    {duel.status === 'in_progress' && (
                      <Button size="sm" className="w-full">
                        Continue Duel
                      </Button>
                    )}
                    
                    {duel.status === 'completed' && (
                      <div className="text-center">
                        {duel.winner === userId ? (
                          <div className="text-green-600 font-medium">Victory! +100 XP</div>
                        ) : (
                          <div className="text-red-600 font-medium">Defeat</div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {activeDuels.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Swords className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Active Duels</h3>
                <p className="text-gray-500">Challenge other players to test your heritage knowledge!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Expeditions */}
        <TabsContent value="expeditions" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Available Expeditions</h2>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Expedition
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableExpeditions.map((expedition) => (
              <Card key={expedition.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <h3 className="font-semibold">{expedition.name}</h3>
                    <p className="text-sm text-gray-600">{expedition.description}</p>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Status:</span>
                      <span className="font-medium capitalize">{expedition.status}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Progress:</span>
                      <span>{expedition.progress}%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Participants:</span>
                      <span>{expedition.currentPlayers.length}/{expedition.maxPlayers}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Rewards:</span>
                      <span className="font-medium text-green-600">{expedition.rewards.length} items</span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-1">Monument:</div>
                    <div className="text-sm font-medium">{expedition.monument}</div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleJoinExpedition(expedition.id)}
                    disabled={expedition.currentPlayers.length >= expedition.maxPlayers}
                  >
                    {expedition.currentPlayers.length >= expedition.maxPlayers ? 'Full' : 'Join Expedition'}
                  </Button>
                </CardContent>
              </Card>
            ))}

            {availableExpeditions.length === 0 && (
              <div className="col-span-full text-center py-8">
                <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Available Expeditions</h3>
                <p className="text-gray-500">Create or wait for new co-op expeditions to begin!</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Guilds */}
        <TabsContent value="guilds" className="space-y-6">
          {userGuild ? (
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  {userGuild.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Description</div>
                    <p className="text-sm">{userGuild.description}</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Members</div>
                    <p className="text-sm font-medium">{userGuild.memberCount}</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Level</div>
                    <p className="text-sm font-medium">Level {userGuild.level}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Guild
                  </Button>
                  <Button size="sm" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    View Members
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Join a Guild</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Create Guild
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Guild</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Guild Name</label>
                        <Input placeholder="Enter guild name..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <Input placeholder="Describe your guild..." />
                      </div>
                      <Button className="w-full">Create Guild</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search guilds..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableGuilds
                  .filter(guild => 
                    guild.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    guild.description.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((guild) => (
                    <Card key={guild.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <div className="mb-3">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-600" />
                            {guild.name}
                          </h3>
                          <p className="text-sm text-gray-600">{guild.description}</p>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Members:</span>
                            <span>{guild.memberCount}/50</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Level:</span>
                            <span>Level {guild.level}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">State:</span>
                            <span className="capitalize">{guild.state}</span>
                          </div>
                        </div>
                        
                        <Button 
                          size="sm" 
                          className="w-full"
                          onClick={() => handleJoinGuild(guild.id)}
                          disabled={guild.memberCount >= 50}
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          {guild.memberCount >= 50 ? 'Full' : 'Join Guild'}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* Leaderboards */}
        <TabsContent value="leaderboards" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Weekly Leaderboard</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Daily</Button>
              <Button size="sm">Weekly</Button>
              <Button size="sm" variant="outline">All Time</Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="space-y-0">
                {leaderboards.map((entry, index) => (
                  <div 
                    key={entry.userId}
                    className={`flex items-center gap-4 p-4 border-b last:border-b-0 ${
                      entry.userId === userId ? 'bg-blue-50 border-blue-200' : ''
                    }`}
                  >
                    <div className="flex items-center justify-center w-10 h-10">
                      {index < 3 ? (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' :
                          'bg-orange-500'
                        }`}>
                          {index + 1}
                        </div>
                      ) : (
                        <span className="text-lg font-semibold text-gray-500">#{index + 1}</span>
                      )}
                    </div>
                    
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{entry.username.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="font-semibold">{entry.username}</div>
                      <div className="text-sm text-gray-600">Rank #{entry.rank}</div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-semibold">{entry.score.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">XP</div>
                    </div>
                    
                    {entry.userId === userId && (
                      <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                        You
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MultiplayerHub;