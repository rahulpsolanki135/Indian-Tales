import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Trophy, 
  Star, 
  Award, 
  Target, 
  Zap, 
  Crown, 
  Medal, 
  Flame,
  Camera,
  BookOpen,
  Users,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Sparkles
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'documentation' | 'community' | 'learning' | 'special';
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: string;
  isUnlocked: boolean;
  progress?: number;
  maxProgress?: number;
}

interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  points: number;
  level: number;
  specialization: string;
  isCurrentUser?: boolean;
}

const GamificationDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data
  const userStats = {
    totalPoints: 2845,
    level: 12,
    nextLevelPoints: 3000,
    currentLevelPoints: 2500,
    rank: 23,
    streak: 15,
    achievementsUnlocked: 18,
    totalAchievements: 45,
  };

  // Mock achievements data
  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first heritage site documentation',
      icon: <Camera className="h-5 w-5" />,
      category: 'documentation',
      points: 50,
      rarity: 'common',
      isUnlocked: true,
      unlockedAt: '2024-08-15'
    },
    {
      id: '2',
      title: 'Knowledge Seeker',
      description: 'Complete 5 training modules',
      icon: <BookOpen className="h-5 w-5" />,
      category: 'learning',
      points: 150,
      rarity: 'common',
      isUnlocked: true,
      unlockedAt: '2024-08-20'
    },
    {
      id: '3',
      title: 'Community Builder',
      description: 'Help 10 new volunteers get started',
      icon: <Users className="h-5 w-5" />,
      category: 'community',
      points: 300,
      rarity: 'rare',
      isUnlocked: true,
      unlockedAt: '2024-09-05'
    },
    {
      id: '4',
      title: 'Heritage Explorer',
      description: 'Document sites in 5 different states',
      icon: <MapPin className="h-5 w-5" />,
      category: 'documentation',
      points: 500,
      rarity: 'epic',
      isUnlocked: false,
      progress: 3,
      maxProgress: 5
    },
    {
      id: '5',
      title: 'Master Photographer',
      description: 'Upload 100 high-quality heritage photos',
      icon: <Camera className="h-5 w-5" />,
      category: 'documentation',
      points: 1000,
      rarity: 'legendary',
      isUnlocked: false,
      progress: 67,
      maxProgress: 100
    },
    {
      id: '6',
      title: 'Dedication Streak',
      description: 'Maintain a 30-day contribution streak',
      icon: <Flame className="h-5 w-5" />,
      category: 'special',
      points: 750,
      rarity: 'epic',
      isUnlocked: false,
      progress: 15,
      maxProgress: 30
    }
  ];

  // Mock leaderboard data
  const leaderboard: LeaderboardEntry[] = [
    { rank: 1, userId: '1', name: 'Priya Sharma', avatar: '/api/placeholder/40/40', points: 5420, level: 18, specialization: 'Architecture' },
    { rank: 2, userId: '2', name: 'Rajesh Kumar', avatar: '/api/placeholder/40/40', points: 4850, level: 16, specialization: 'Folk Arts' },
    { rank: 3, userId: '3', name: 'Anita Gupta', avatar: '/api/placeholder/40/40', points: 4320, level: 15, specialization: 'Museums' },
    { rank: 4, userId: '4', name: 'Vikram Singh', avatar: '/api/placeholder/40/40', points: 3980, level: 14, specialization: 'Monuments' },
    { rank: 5, userId: '5', name: 'Meera Patel', avatar: '/api/placeholder/40/40', points: 3750, level: 13, specialization: 'Festivals' },
    // ... more entries
    { rank: 23, userId: 'current', name: 'You', avatar: '/api/placeholder/40/40', points: 2845, level: 12, specialization: 'Photography', isCurrentUser: true },
  ];

  // Mock milestones
  const upcomingMilestones = [
    { points: 3000, reward: 'Level 13 Badge', progress: (userStats.totalPoints / 3000) * 100 },
    { points: 3500, reward: 'Heritage Specialist Certificate', progress: (userStats.totalPoints / 3500) * 100 },
    { points: 5000, reward: 'Golden Contributor Badge', progress: (userStats.totalPoints / 5000) * 100 },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500';
      case 'rare': return 'bg-blue-500';
      case 'epic': return 'bg-purple-500';
      case 'legendary': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-200';
      case 'rare': return 'border-blue-200 shadow-blue-100';
      case 'epic': return 'border-purple-200 shadow-purple-100';
      case 'legendary': return 'border-yellow-200 shadow-yellow-100';
      default: return 'border-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Achievements & Progress</h1>
          <p className="text-muted-foreground mt-2">
            Track your heritage preservation journey and celebrate milestones
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
            <Crown className="h-3 w-3 mr-1" />
            Level {userStats.level}
          </Badge>
          <Badge variant="outline" className="border-primary text-primary">
            <Zap className="h-3 w-3 mr-1" />
            {userStats.totalPoints} Points
          </Badge>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gradient">{userStats.totalPoints}</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
              <Trophy className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gradient">#{userStats.rank}</p>
                <p className="text-sm text-muted-foreground">Global Rank</p>
              </div>
              <Medal className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gradient">{userStats.streak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
              <Flame className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gradient">
                  {userStats.achievementsUnlocked}/{userStats.totalAchievements}
                </p>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Level Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Level Progress
              </CardTitle>
              <CardDescription>
                {userStats.nextLevelPoints - userStats.totalPoints} points to Level {userStats.level + 1}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress 
                  value={((userStats.totalPoints - userStats.currentLevelPoints) / (userStats.nextLevelPoints - userStats.currentLevelPoints)) * 100} 
                  className="h-3"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Level {userStats.level}</span>
                  <span>{userStats.totalPoints} / {userStats.nextLevelPoints} points</span>
                  <span>Level {userStats.level + 1}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {achievements.filter(a => a.isUnlocked).slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    <div className={`p-2 rounded-lg ${getRarityColor(achievement.rarity)} text-white`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">+{achievement.points} pts</Badge>
                      {achievement.unlockedAt && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(achievement.unlockedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <Card 
                key={achievement.id} 
                className={`${getRarityBorder(achievement.rarity)} ${
                  achievement.isUnlocked ? 'shadow-md' : 'opacity-75'
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${
                      achievement.isUnlocked 
                        ? getRarityColor(achievement.rarity) 
                        : 'bg-gray-200'
                    } text-white`}>
                      {achievement.icon}
                    </div>
                    <Badge 
                      variant={achievement.isUnlocked ? "default" : "outline"}
                      className={achievement.isUnlocked ? getRarityColor(achievement.rarity) : ''}
                    >
                      {achievement.rarity}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {achievement.progress !== undefined && achievement.maxProgress && (
                      <>
                        <Progress 
                          value={(achievement.progress / achievement.maxProgress) * 100} 
                          className="h-2"
                        />
                        <p className="text-sm text-muted-foreground">
                          {achievement.progress} / {achievement.maxProgress}
                        </p>
                      </>
                    )}
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">+{achievement.points} points</Badge>
                      {achievement.isUnlocked && (
                        <Badge variant="secondary" className="text-green-600 bg-green-50">
                          <Star className="h-3 w-3 mr-1" />
                          Unlocked
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Global Leaderboard
              </CardTitle>
              <CardDescription>
                Top heritage guardians this month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard.map((entry) => (
                  <div 
                    key={entry.userId} 
                    className={`flex items-center gap-4 p-3 rounded-lg border ${
                      entry.isCurrentUser ? 'bg-primary/5 border-primary/20' : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        entry.rank <= 3 ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' : 'bg-muted'
                      }`}>
                        {entry.rank <= 3 && entry.rank === 1 && <Crown className="h-4 w-4" />}
                        {entry.rank <= 3 && entry.rank !== 1 && <Medal className="h-4 w-4" />}
                        {entry.rank > 3 && entry.rank}
                      </div>
                      <img 
                        src={entry.avatar} 
                        alt={entry.name}
                        className="w-10 h-10 rounded-full"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{entry.name}</h4>
                        {entry.isCurrentUser && (
                          <Badge variant="outline" className="text-xs">You</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.specialization}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-bold text-primary">{entry.points.toLocaleString()} pts</p>
                      <p className="text-sm text-muted-foreground">Level {entry.level}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="milestones" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Upcoming Milestones
              </CardTitle>
              <CardDescription>
                Rewards waiting for you to unlock
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {upcomingMilestones.map((milestone, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">{milestone.reward}</h4>
                        <p className="text-sm text-muted-foreground">
                          {milestone.points} points required
                        </p>
                      </div>
                      <Badge variant="outline">
                        {milestone.points - userStats.totalPoints} points to go
                      </Badge>
                    </div>
                    <Progress value={milestone.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Point Rewards Info */}
          <Card>
            <CardHeader>
              <CardTitle>How to Earn Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-medium">Documentation Activities</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Upload heritage photo</span>
                      <Badge variant="outline">+10 pts</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Complete site documentation</span>
                      <Badge variant="outline">+50 pts</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Write detailed description</span>
                      <Badge variant="outline">+25 pts</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Community Activities</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Help fellow volunteer</span>
                      <Badge variant="outline">+15 pts</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Attend community event</span>
                      <Badge variant="outline">+30 pts</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Complete training module</span>
                      <Badge variant="outline">+20 pts</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GamificationDashboard;