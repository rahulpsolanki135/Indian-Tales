import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Trophy, 
  Medal,
  Star,
  Crown,
  TrendingUp,
  Calendar,
  Users,
  Target,
  Flame,
  Award
} from 'lucide-react';
import { MultiplayerService } from '@/services/multiplayerService';
import { CharacterService } from '@/services/characterService';
import { LeaderboardEntry, Leaderboard } from '@/types/game';

interface GameLeaderboardProps {
  userId: string;
}

const GameLeaderboard: React.FC<GameLeaderboardProps> = ({ userId }) => {
  const [weeklyLeaderboard, setWeeklyLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [dailyLeaderboard, setDailyLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [allTimeLeaderboard, setAllTimeLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [userRankings, setUserRankings] = useState<{[key: string]: any}>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('weekly');

  useEffect(() => {
    loadLeaderboardData();
  }, [userId]);

  const loadLeaderboardData = async () => {
    try {
      setLoading(true);
      
      const [
        weeklyData,
        dailyData,
        allTimeData,
        profile
      ] = await Promise.all([
        MultiplayerService.getLeaderboard('general', 'weekly'),
        MultiplayerService.getLeaderboard('general', 'daily'),
        MultiplayerService.getLeaderboard('general', 'all_time'),
        CharacterService.getCharacterProfile(userId)
      ]);

      setWeeklyLeaderboard(weeklyData?.entries || []);
      setDailyLeaderboard(dailyData?.entries || []);
      setAllTimeLeaderboard(allTimeData?.entries || []);
      setUserProfile(profile);

      // Get user rankings
      const [weeklyRank, dailyRank, allTimeRank] = await Promise.all([
        MultiplayerService.getUserRanking(userId, 'general', 'weekly'),
        MultiplayerService.getUserRanking(userId, 'general', 'daily'),
        MultiplayerService.getUserRanking(userId, 'general', 'all_time')
      ]);

      setUserRankings({
        weekly: weeklyRank,
        daily: dailyRank,
        allTime: allTimeRank
      });

    } catch (error) {
      console.error('Error loading leaderboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-orange-500" />;
      default: return <span className="text-lg font-bold text-gray-500">#{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank <= 3) return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
    if (rank <= 10) return 'bg-gradient-to-r from-blue-400 to-blue-600 text-white';
    if (rank <= 50) return 'bg-gradient-to-r from-green-400 to-green-600 text-white';
    return 'bg-gray-100 text-gray-700';
  };

  const getProgressColor = (rank: number, total: number) => {
    const percentage = (rank / total) * 100;
    if (percentage <= 10) return 'text-green-600';
    if (percentage <= 30) return 'text-blue-600';
    if (percentage <= 60) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const formatScore = (score: number) => {
    if (score >= 1000000) return `${(score / 1000000).toFixed(1)}M`;
    if (score >= 1000) return `${(score / 1000).toFixed(1)}K`;
    return score.toString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const renderLeaderboard = (entries: LeaderboardEntry[], period: string) => (
    <div className="space-y-3">
      {entries.map((entry, index) => {
        const rank = index + 1;
        const isCurrentUser = entry.userId === userId;

        return (
          <Card 
            key={entry.userId}
            className={`transition-all hover:shadow-md ${
              isCurrentUser ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            } ${rank <= 3 ? 'border-2 border-yellow-300 bg-gradient-to-r from-yellow-50 to-amber-50' : ''}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="flex items-center justify-center w-12 h-12">
                  {getRankIcon(rank)}
                </div>

                {/* Avatar */}
                <Avatar className="w-12 h-12 border-2 border-orange-200">
                  <AvatarFallback className="bg-gradient-to-r from-orange-400 to-red-400 text-white">
                    {entry.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {/* User Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{entry.username}</h3>
                    {isCurrentUser && (
                      <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                        You
                      </Badge>
                    )}
                    {rank <= 3 && (
                      <Badge variant="outline" className="border-yellow-500 text-yellow-700">
                        Top 3
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Rank #{entry.rank}</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {entry.score.toLocaleString()} XP
                    </span>
                  </div>
                </div>

                {/* Score */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-800">
                    {formatScore(entry.score)}
                  </div>
                  <div className="text-sm text-gray-500">points</div>
                </div>

                {/* Rank Badge */}
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRankBadgeColor(rank)}`}>
                  #{rank}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {entries.length === 0 && (
        <div className="text-center py-8">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Rankings Yet</h3>
          <p className="text-gray-500">Be the first to appear on the {period} leaderboard!</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Game Leaderboards</h1>
        <p className="text-gray-600">See how you rank among cultural explorers</p>
      </div>

      {/* User Stats Overview */}
      {userProfile && (
        <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <Avatar className="w-20 h-20 border-4 border-indigo-300">
                <AvatarFallback className="bg-gradient-to-r from-indigo-400 to-purple-400 text-white text-xl">
                  {userProfile.title.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{userProfile.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-indigo-600">Level {userProfile.level}</div>
                    <div className="text-sm text-gray-600">Current Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-purple-600">{userProfile.xp.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total XP</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">
                      {userRankings.weekly ? `#${userRankings.weekly.rank}` : 'Unranked'}
                    </div>
                    <div className="text-sm text-gray-600">Weekly Rank</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="daily" className="flex items-center gap-2">
            <Flame className="w-4 h-4" />
            Daily
          </TabsTrigger>
          <TabsTrigger value="weekly" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Weekly
          </TabsTrigger>
          <TabsTrigger value="all_time" className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            All Time
          </TabsTrigger>
        </TabsList>

        {/* Daily Leaderboard */}
        <TabsContent value="daily" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Daily Champions
            </h2>
            <div className="text-sm text-gray-600">
              Updates every 24 hours
            </div>
          </div>
          {renderLeaderboard(dailyLeaderboard, 'daily')}
        </TabsContent>

        {/* Weekly Leaderboard */}
        <TabsContent value="weekly" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              Weekly Champions
            </h2>
            <div className="text-sm text-gray-600">
              Resets every Monday
            </div>
          </div>
          {renderLeaderboard(weeklyLeaderboard, 'weekly')}
        </TabsContent>

        {/* All Time Leaderboard */}
        <TabsContent value="all_time" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              All-Time Legends
            </h2>
            <div className="text-sm text-gray-600">
              Since platform launch
            </div>
          </div>
          {renderLeaderboard(allTimeLeaderboard, 'all-time')}
        </TabsContent>
      </Tabs>

      {/* User Progress Card */}
      {userProfile && userRankings.weekly && (
        <Card className="mt-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {userRankings.daily ? `#${userRankings.daily.rank}` : 'Unranked'}
                </div>
                <div className="text-sm text-gray-600">Daily Rank</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  {userRankings.weekly ? `#${userRankings.weekly.rank}` : 'Unranked'}
                </div>
                <div className="text-sm text-gray-600">Weekly Rank</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-yellow-600 mb-1">
                  {userRankings.allTime ? `#${userRankings.allTime.rank}` : 'Unranked'}
                </div>
                <div className="text-sm text-gray-600">All-Time Rank</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GameLeaderboard;