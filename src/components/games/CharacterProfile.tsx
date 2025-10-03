import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Crown, 
  Star, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Award,
  Palette,
  Zap,
  Settings,
  Plus,
  Minus
} from 'lucide-react';
import { CharacterService } from '@/services/game';
import { CharacterProfile, AvatarStyle, AvatarItem, SkillPoints } from '@/types/game';

interface CharacterProfileComponentProps {
  userId: string;
}

interface CharacterStats {
  level: number;
  totalXP: number;
  questsCompleted: number;
  achievementsUnlocked: number;
  gameTime: number;
}

interface SkillTreeInfo {
  skills: Array<{
    id: string;
    name: string;
    level: number;
    maxLevel: number;
    description: string;
  }>;
  availablePoints: number;
}

const CharacterProfileComponent: React.FC<CharacterProfileComponentProps> = ({ userId }) => {
  const [profile, setProfile] = useState<CharacterProfile | null>(null);
  const [stats, setStats] = useState<CharacterStats | null>(null);
  const [availableStyles, setAvailableStyles] = useState<AvatarStyle[]>([]);
  const [availableItems, setAvailableItems] = useState<AvatarItem[]>([]);
  const [skillTreeInfo, setSkillTreeInfo] = useState<SkillTreeInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacterData();
  }, [userId]);

  const loadCharacterData = async () => {
    try {
      setLoading(true);
      
      const [characterProfile, characterStats] = await Promise.all([
        CharacterService.getCharacterProfile(userId),
        CharacterService.getCharacterStats(userId)
      ]);

      if (characterProfile) {
        setProfile(characterProfile);
        setStats(characterStats);
        
        const styles = CharacterService.getAvailableAvatarStyles(characterProfile.level);
        const items = CharacterService.getAvailableAvatarItems(characterProfile.level);
        const skillInfo = CharacterService.getSkillTreeInfo();
        
        setAvailableStyles(styles);
        setAvailableItems(items);
        setSkillTreeInfo(skillInfo);
      }
    } catch (error) {
      console.error('Error loading character data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeAvatarStyle = async (newStyle: AvatarStyle) => {
    try {
      const success = await CharacterService.changeAvatarStyle(userId, newStyle);
      if (success) {
        await loadCharacterData();
      }
    } catch (error) {
      console.error('Error changing avatar style:', error);
    }
  };

  const handleEquipItem = async (itemId: string) => {
    try {
      const success = await CharacterService.equipAvatarItem(userId, itemId);
      if (success) {
        await loadCharacterData();
      }
    } catch (error) {
      console.error('Error equipping item:', error);
    }
  };

  const handleUnequipItem = async (itemId: string) => {
    try {
      const success = await CharacterService.unequipAvatarItem(userId, itemId);
      if (success) {
        await loadCharacterData();
      }
    } catch (error) {
      console.error('Error unequipping item:', error);
    }
  };

  const handleAllocateSkillPoint = async (skillType: keyof SkillPoints) => {
    try {
      const success = await CharacterService.allocateSkillPoints(userId, skillType, 1);
      if (success) {
        await loadCharacterData();
      }
    } catch (error) {
      console.error('Error allocating skill point:', error);
    }
  };

  const getSkillIcon = (skillType: keyof SkillPoints) => {
    switch (skillType) {
      case 'architecture': return '🏛️';
      case 'arts': return '🎨';
      case 'music': return '🎵';
      case 'cuisine': return '🍛';
      case 'languages': return '📚';
      default: return '⭐';
    }
  };

  if (loading || !profile || !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const availableSkillPoints = stats.totalSkillPoints - stats.allocatedSkillPoints;

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Character Profile</h1>
        <p className="text-gray-600">Customize your cultural explorer</p>
      </div>

      {/* Profile Overview */}
      <Card className="mb-6 bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-orange-300">
              <AvatarImage src={`/avatars/${profile.avatarStyle.region}-${profile.avatarStyle.style}.png`} />
              <AvatarFallback style={{ backgroundColor: profile.avatarStyle.baseColor }}>
                {profile.title.charAt(0)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{profile.title}</h2>
                <Badge className="bg-orange-100 text-orange-800 border-orange-300">
                  Level {profile.level}
                </Badge>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Experience Points</span>
                  <span className="text-sm font-medium">{profile.xp.toLocaleString()} / {CharacterService.getXPForNextLevel(profile.level).toLocaleString()}</span>
                </div>
                <Progress 
                  value={(profile.xp / CharacterService.getXPForNextLevel(profile.level)) * 100} 
                  className="h-2"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>Joined {stats.joinedDaysAgo} days ago</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{Math.floor(stats.totalPlayTime / 60)}h played</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-500" />
                  <span>Region: {profile.avatarStyle.region}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="avatar" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="avatar" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Avatar
          </TabsTrigger>
          <TabsTrigger value="skills" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Skills
          </TabsTrigger>
          <TabsTrigger value="achievements" className="flex items-center gap-2">
            <Crown className="w-4 h-4" />
            Achievements
          </TabsTrigger>
        </TabsList>

        {/* Avatar Customization */}
        <TabsContent value="avatar" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Avatar Styles */}
            <Card>
              <CardHeader>
                <CardTitle>Avatar Styles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {availableStyles.map((style, index) => (
                    <div
                      key={index}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        profile.avatarStyle.region === style.region && profile.avatarStyle.style === style.style
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleChangeAvatarStyle(style)}
                    >
                      <div
                        className="w-full h-16 rounded-md mb-2"
                        style={{ backgroundColor: style.baseColor }}
                      />
                      <div className="text-sm font-medium capitalize">{style.region}</div>
                      <div className="text-xs text-gray-500 capitalize">{style.style}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Avatar Items */}
            <Card>
              <CardHeader>
                <CardTitle>Avatar Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {availableItems.map((item) => {
                    const isEquipped = profile.equippedItems.some(equipped => equipped.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className={`p-3 border rounded-lg ${
                          isEquipped ? 'border-green-500 bg-green-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-gray-600 capitalize">{item.type} - {item.region}</div>
                            <Badge 
                              variant="outline" 
                              className={`text-xs mt-1 ${
                                item.rarity === 'legendary' ? 'border-orange-500 text-orange-700' :
                                item.rarity === 'epic' ? 'border-purple-500 text-purple-700' :
                                item.rarity === 'rare' ? 'border-blue-500 text-blue-700' :
                                'border-gray-500 text-gray-700'
                              }`}
                            >
                              {item.rarity}
                            </Badge>
                          </div>
                          <div>
                            {isEquipped ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleUnequipItem(item.id)}
                              >
                                Unequip
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                onClick={() => handleEquipItem(item.id)}
                              >
                                Equip
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Equipped Items Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Currently Equipped</CardTitle>
            </CardHeader>
            <CardContent>
              {profile.equippedItems.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No items equipped</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {profile.equippedItems.map((item) => (
                    <Badge key={item.id} variant="outline" className="flex items-center gap-1">
                      {item.name}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-4 w-4 p-0 hover:bg-red-100"
                        onClick={() => handleUnequipItem(item.id)}
                      >
                        ×
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Skills */}
        <TabsContent value="skills" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Skill Points
                <Badge variant="outline">
                  {availableSkillPoints} available
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(profile.skillPoints).map(([skillType, points]) => {
                  const skill = skillTreeInfo[skillType as keyof SkillPoints];
                  return (
                    <div key={skillType} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{getSkillIcon(skillType as keyof SkillPoints)}</span>
                          <div>
                            <h3 className="font-semibold capitalize">{skillType}</h3>
                            <p className="text-sm text-gray-600">{skill.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-blue-600">{points}</span>
                          <Button
                            size="sm"
                            onClick={() => handleAllocateSkillPoint(skillType as keyof SkillPoints)}
                            disabled={availableSkillPoints === 0}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <Progress value={Math.min((points / 20) * 100, 100)} className="h-2" />
                        <div className="text-xs text-gray-500 mt-1">
                          Level {Math.floor(points / 5) + 1} ({points % 5}/5 to next level)
                        </div>
                      </div>

                      <div className="text-sm">
                        <div className="font-medium text-gray-700 mb-1">Benefits:</div>
                        <ul className="text-gray-600 list-disc list-inside space-y-1">
                          {skill.benefits.map((benefit: string, index: number) => (
                            <li key={index}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements */}
        <TabsContent value="achievements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Character Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Crown className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">Achievements Coming Soon</h3>
                <p className="text-gray-500">Complete quests and explore to unlock special achievements!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CharacterProfileComponent;