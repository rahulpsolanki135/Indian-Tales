import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Bell, Calendar, Camera, FileText, Heart, MapPin, Star, Trophy, Upload, Users } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';
import { useTranslation } from 'react-i18next';
import MyContributions from '../components/volunteer/MyContributions';
import HeritageSitesManagement from '../components/volunteer/HeritageSitesManagement';
import CommunityEngagement from '../components/volunteer/CommunityEngagement';
import EventsActivities from '../components/volunteer/EventsActivities';
import LearningResources from '../components/volunteer/LearningResources';
import VolunteerProfile from '../components/volunteer/VolunteerProfile';
import GamificationDashboard from '../components/volunteer/GamificationDashboard';

interface VolunteerStats {
  totalContributions: number;
  sitesDocumented: number;
  eventsParticipated: number;
  impactScore: number;
  badgesEarned: number;
  currentLevel: string;
}

interface RecentActivity {
  id: string;
  type: 'contribution' | 'event' | 'badge' | 'comment';
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
}

interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'workshop' | 'heritage_walk' | 'festival' | 'documentation';
  participants: number;
  maxParticipants: number;
}

const VolunteerDashboard: React.FC = () => {
  const { user, session } = useAuth();
  const isAuthenticated = !!user && !!session;
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<VolunteerStats>({
    totalContributions: 0,
    sitesDocumented: 0,
    eventsParticipated: 0,
    impactScore: 0,
    badgesEarned: 0,
    currentLevel: 'Heritage Explorer'
  });

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'contribution',
      title: 'New Heritage Site Added',
      description: 'Documented Chhatrapati Shivaji Terminus with historical details',
      timestamp: '2 hours ago',
      icon: <MapPin className="h-4 w-4 text-orange-600" />
    },
    {
      id: '2',
      type: 'badge',
      title: 'Achievement Unlocked',
      description: 'Earned "Story Keeper" badge for folklore contributions',
      timestamp: '1 day ago',
      icon: <Trophy className="h-4 w-4 text-yellow-600" />
    },
    {
      id: '3',
      type: 'event',
      title: 'Event Participation',
      description: 'Attended Diwali Festival Documentation Workshop',
      timestamp: '3 days ago',
      icon: <Calendar className="h-4 w-4 text-blue-600" />
    },
    {
      id: '4',
      type: 'comment',
      title: 'Community Feedback',
      description: 'Received appreciation for Ajanta Caves documentation',
      timestamp: '5 days ago',
      icon: <Heart className="h-4 w-4 text-red-600" />
    }
  ]);

  const [upcomingEvents] = useState<UpcomingEvent[]>([
    {
      id: '1',
      title: 'Heritage Photography Workshop',
      date: '2025-10-05',
      location: 'India Gate, New Delhi',
      type: 'workshop',
      participants: 15,
      maxParticipants: 25
    },
    {
      id: '2',
      title: 'Durga Puja Festival Documentation',
      date: '2025-10-08',
      location: 'Kolkata, West Bengal',
      type: 'festival',
      participants: 8,
      maxParticipants: 20
    },
    {
      id: '3',
      title: 'Hampi Heritage Walk',
      date: '2025-10-12',
      location: 'Hampi, Karnataka',
      type: 'heritage_walk',
      participants: 12,
      maxParticipants: 15
    }
  ]);

  useEffect(() => {
    // Simulate loading user stats
    if (isAuthenticated && user) {
      setStats({
        totalContributions: 24,
        sitesDocumented: 8,
        eventsParticipated: 5,
        impactScore: 1250,
        badgesEarned: 3,
        currentLevel: 'Heritage Guardian'
      });
    }
  }, [isAuthenticated, user]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-orange-800">Access Restricted</CardTitle>
            <CardDescription>Please sign in to access the volunteer dashboard</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Sign In to Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'workshop': return 'bg-blue-100 text-blue-800';
      case 'festival': return 'bg-purple-100 text-purple-800';
      case 'heritage_walk': return 'bg-green-100 text-green-800';
      case 'documentation': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'workshop': return <Camera className="h-4 w-4" />;
      case 'festival': return <Star className="h-4 w-4" />;
      case 'heritage_walk': return <MapPin className="h-4 w-4" />;
      case 'documentation': return <FileText className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16 border-4 border-orange-200">
              <AvatarImage src={user?.user_metadata?.avatar_url} />
              <AvatarFallback className="bg-orange-100 text-orange-800 text-xl font-bold">
                {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || 'V'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold text-orange-900">
                Welcome back, {user?.user_metadata?.full_name || 'Heritage Volunteer'}!
              </h1>
              <p className="text-orange-700">
                Level: <span className="font-semibold">{stats.currentLevel}</span> • 
                Impact Score: <span className="font-semibold">{stats.impactScore}</span>
              </p>
            </div>
            <div className="ml-auto">
              <Button variant="outline" size="sm" className="mr-2">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Total Contributions</p>
                    <p className="text-3xl font-bold text-orange-900">{stats.totalContributions}</p>
                  </div>
                  <FileText className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Sites Documented</p>
                    <p className="text-3xl font-bold text-orange-900">{stats.sitesDocumented}</p>
                  </div>
                  <MapPin className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Events Participated</p>
                    <p className="text-3xl font-bold text-orange-900">{stats.eventsParticipated}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Badges Earned</p>
                    <p className="text-3xl font-bold text-orange-900">{stats.badgesEarned}</p>
                  </div>
                  <Trophy className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8 lg:w-auto lg:grid-cols-8 bg-white/80 backdrop-blur-sm border border-orange-200">
            <TabsTrigger value="overview" className="text-sm">Overview</TabsTrigger>
            <TabsTrigger value="contributions" className="text-sm">My Work</TabsTrigger>
            <TabsTrigger value="heritage" className="text-sm">Sites</TabsTrigger>
            <TabsTrigger value="community" className="text-sm">Community</TabsTrigger>
            <TabsTrigger value="events" className="text-sm">Events</TabsTrigger>
            <TabsTrigger value="learning" className="text-sm">Learning</TabsTrigger>
            <TabsTrigger value="achievements" className="text-sm">Achievements</TabsTrigger>
            <TabsTrigger value="profile" className="text-sm">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-900">
                    <Bell className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Your latest contributions and achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-orange-50/50">
                        <div className="flex-shrink-0 mt-1">
                          {activity.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-orange-900">{activity.title}</p>
                          <p className="text-sm text-orange-700">{activity.description}</p>
                          <p className="text-xs text-orange-600 mt-1">{activity.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-900">
                    <Calendar className="h-5 w-5" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>Heritage events and volunteer opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="p-4 rounded-lg border border-orange-200 bg-white/50">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {getEventTypeIcon(event.type)}
                            <h4 className="font-medium text-orange-900">{event.title}</h4>
                          </div>
                          <Badge className={getEventTypeColor(event.type)}>
                            {event.type.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-orange-700 mb-2">{event.location}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-orange-600">
                            {new Date(event.date).toLocaleDateString()}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-orange-600">
                              {event.participants}/{event.maxParticipants} participants
                            </span>
                            <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-xs">
                              Join
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Section */}
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-900">
                  <Trophy className="h-5 w-5" />
                  Your Heritage Journey
                </CardTitle>
                <CardDescription>Track your progress as a heritage guardian</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-orange-800">Level Progress</span>
                      <span className="text-sm text-orange-600">75% to next level</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-lg bg-orange-50">
                      <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <h4 className="font-medium text-orange-900">Heritage Explorer</h4>
                      <p className="text-xs text-orange-600">Earned for first 5 contributions</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-orange-50">
                      <Star className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <h4 className="font-medium text-orange-900">Story Keeper</h4>
                      <p className="text-xs text-orange-600">Earned for folklore submissions</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-orange-50 opacity-50">
                      <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <h4 className="font-medium text-gray-500">Community Leader</h4>
                      <p className="text-xs text-gray-400">Help 10 new volunteers</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Contributions Tab */}
          <TabsContent value="contributions">
            <MyContributions />
          </TabsContent>

          <TabsContent value="heritage">
            <HeritageSitesManagement />
          </TabsContent>

          <TabsContent value="community">
            <CommunityEngagement />
          </TabsContent>

          <TabsContent value="events">
            <EventsActivities />
          </TabsContent>

          <TabsContent value="learning">
            <LearningResources />
          </TabsContent>

          <TabsContent value="achievements">
            <GamificationDashboard />
          </TabsContent>

          <TabsContent value="profile">
            <VolunteerProfile />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VolunteerDashboard;