import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Target, 
  Clock, 
  Map, 
  Star, 
  CheckCircle, 
  Play,
  Filter,
  Trophy,
  Flame,
  Users,
  Palette
} from 'lucide-react';
import { QuestService } from '@/services/questService';
import { Quest } from '@/types/game';

interface QuestLogProps {
  userId: string;
}

const QuestLog: React.FC<QuestLogProps> = ({ userId }) => {
  const [availableQuests, setAvailableQuests] = useState<Quest[]>([]);
  const [activeQuests, setActiveQuests] = useState<Quest[]>([]);
  const [completedQuests, setCompletedQuests] = useState<Quest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuests();
  }, [userId]);

  const loadQuests = async () => {
    try {
      setLoading(true);
      const [available, active] = await Promise.all([
        QuestService.getAvailableQuests(userId),
        QuestService.getActiveQuests(userId)
      ]);
      
      setAvailableQuests(available);
      setActiveQuests(active);
      
      // Mock completed quests for now
      setCompletedQuests([]);
    } catch (error) {
      console.error('Error loading quests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuest = async (questId: string) => {
    try {
      const success = await QuestService.startQuest(userId, questId);
      if (success) {
        await loadQuests(); // Refresh quest lists
      }
    } catch (error) {
      console.error('Error starting quest:', error);
    }
  };

  const handleUpdateProgress = async (questId: string, progress: number) => {
    try {
      await QuestService.updateQuestProgress(userId, questId, progress);
      await loadQuests(); // Refresh quest lists
    } catch (error) {
      console.error('Error updating quest progress:', error);
    }
  };

  const getQuestTypeIcon = (type: string) => {
    switch (type) {
      case 'discovery': return <Target className="w-4 h-4" />;
      case 'festival': return <Star className="w-4 h-4" />;
      case 'artisan': return <Palette className="w-4 h-4" />;
      case 'state_explorer': return <Map className="w-4 h-4" />;
      case 'daily_mission': return <Flame className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const getQuestTypeColor = (type: string) => {
    switch (type) {
      case 'discovery': return 'bg-blue-100 text-blue-800';
      case 'festival': return 'bg-purple-100 text-purple-800';
      case 'artisan': return 'bg-green-100 text-green-800';
      case 'state_explorer': return 'bg-orange-100 text-orange-800';
      case 'daily_mission': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filterQuests = (quests: Quest[]) => {
    let filtered = quests;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(quest => 
        quest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quest.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(quest => quest.type === filterType);
    }

    return filtered;
  };

  const QuestCard: React.FC<{ quest: Quest; showProgress?: boolean; showStartButton?: boolean }> = ({ 
    quest, 
    showProgress = false, 
    showStartButton = false 
  }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={`${getQuestTypeColor(quest.type)} border-0`}>
                <div className="flex items-center gap-1">
                  {getQuestTypeIcon(quest.type)}
                  {quest.type.replace('_', ' ')}
                </div>
              </Badge>
              <Badge variant="outline" className={getDifficultyColor(quest.difficulty)}>
                {quest.difficulty}
              </Badge>
            </div>
            
            <h3 className="font-semibold text-lg mb-2">{quest.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{quest.description}</p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {quest.estimatedTime} min
              </span>
              {quest.location && (
                <span className="flex items-center gap-1">
                  <Map className="w-4 h-4" />
                  {quest.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                {quest.rewards.length} rewards
              </span>
            </div>

            {quest.requirements && quest.requirements.length > 0 && (
              <div className="mt-3">
                <div className="text-sm font-medium text-gray-700 mb-1">Requirements:</div>
                <ul className="text-sm text-gray-600 list-disc list-inside">
                  {quest.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="ml-4 flex flex-col items-end gap-2">
            {showProgress && (
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">{quest.progress}%</div>
                <Progress value={quest.progress} className="w-24" />
                {quest.progress < 100 && (
                  <Button 
                    size="sm" 
                    className="mt-2"
                    onClick={() => handleUpdateProgress(quest.id, Math.min(100, quest.progress + 25))}
                  >
                    Update Progress
                  </Button>
                )}
              </div>
            )}
            
            {showStartButton && (
              <Button 
                size="sm"
                onClick={() => handleStartQuest(quest.id)}
                className="flex items-center gap-1"
              >
                <Play className="w-4 h-4" />
                Start Quest
              </Button>
            )}
          </div>
        </div>

        {/* Rewards Preview */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="text-sm font-medium text-gray-700 mb-2">Rewards:</div>
          <div className="flex flex-wrap gap-2">
            {quest.rewards.map((reward, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {reward.name}: {reward.value}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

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
        <h1 className="text-3xl font-bold mb-2">Quest Log</h1>
        <p className="text-gray-600">Track your cultural exploration journey</p>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search quests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="all">All Types</option>
          <option value="discovery">Discovery</option>
          <option value="festival">Festival</option>
          <option value="artisan">Artisan</option>
          <option value="state_explorer">State Explorer</option>
          <option value="daily_mission">Daily Mission</option>
        </select>
      </div>

      <Tabs defaultValue="available" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="available" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Available ({filterQuests(availableQuests).length})
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center gap-2">
            <Play className="w-4 h-4" />
            Active ({activeQuests.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Completed ({completedQuests.length})
          </TabsTrigger>
        </TabsList>

        {/* Available Quests */}
        <TabsContent value="available" className="space-y-4">
          {filterQuests(availableQuests).length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Target className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  {searchTerm || filterType !== 'all' ? 'No matching quests found' : 'No available quests'}
                </h3>
                <p className="text-gray-500">
                  {searchTerm || filterType !== 'all' 
                    ? 'Try adjusting your search or filter criteria' 
                    : 'Complete more quests to unlock new adventures!'
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filterQuests(availableQuests).map((quest) => (
                <QuestCard key={quest.id} quest={quest} showStartButton />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Active Quests */}
        <TabsContent value="active" className="space-y-4">
          {activeQuests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Play className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No active quests</h3>
                <p className="text-gray-500">Start a quest from the available list to begin your adventure!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} showProgress />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Completed Quests */}
        <TabsContent value="completed" className="space-y-4">
          {completedQuests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No completed quests yet</h3>
                <p className="text-gray-500">Complete your first quest to see your achievements here!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {completedQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default QuestLog;