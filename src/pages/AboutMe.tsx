import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Footer } from '@/components/layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Shield, 
  Camera, 
  Heart, 
  Star, 
  Trophy, 
  BookOpen,
  Globe,
  Clock,
  Award,
  Target,
  Sparkles,
  Edit3,
  Share2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutMe = () => {
  const { user, userRole, userProfile, loading } = useAuth();
  const navigate = useNavigate();
  const [joinedDate, setJoinedDate] = useState<string>('');

  // Debug logging
  console.log('AboutMe component - Debug info:', {
    user: user ? 'User exists' : 'No user',
    userEmail: user?.email,
    userRole,
    loading,
    userProfile: userProfile ? 'Profile exists' : 'No profile'
  });

  // Mock data for achievements and stats (in a real app, this would come from your database)
  const userStats = {
    tourist: {
      sitesVisited: 23,
      photosShared: 156,
      reviewsWritten: 12,
      favoriteHeritage: 'Taj Mahal',
      travelGoal: 'Visit all UNESCO World Heritage Sites in India',
      nextDestination: 'Khajuraho Temples',
      explorationLevel: 'Heritage Explorer',
      explorationProgress: 65
    },
    volunteer: {
      sitesDocumented: 45,
      contributionsApproved: 128,
      volunteersHelped: 18,
      specialization: 'Ancient Architecture',
      currentProject: 'Documenting Mughal Architecture in Delhi',
      impactScore: 892,
      guardianLevel: 'Heritage Guardian',
      guardianProgress: 78,
      badges: ['Documentation Master', 'Community Helper', 'Knowledge Keeper']
    }
  };

  const getCurrentStats = () => {
    return userRole === 'volunteer' ? userStats.volunteer : userStats.tourist;
  };

  const getVolunteerStats = () => userStats.volunteer;
  const getTouristStats = () => userStats.tourist;

  const getInitials = (name: string) => {
    return name?.split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase() || 'U';
  };

  useEffect(() => {
    if (user?.created_at) {
      const date = new Date(user.created_at);
      const formattedDate = date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      setJoinedDate(formattedDate);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center mt-16">
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>Please log in to view your profile</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button onClick={() => navigate('/auth')}>
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const currentStats = getCurrentStats();

  try {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <main className="container mx-auto px-4 py-8 mt-16">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">About Me</h1>
          <p className="text-muted-foreground text-lg">
            Your heritage preservation journey and personal profile
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Main Profile Card */}
          <Card className="border-2 border-primary/20 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="w-24 h-24 border-4 border-primary/20">
                  <AvatarImage src={userProfile?.avatar_url || ""} />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-white">
                    {getInitials(userProfile?.full_name || user.email || 'User')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">
                    {userProfile?.full_name || 'Heritage Enthusiast'}
                  </h2>
                  <Badge 
                    variant="default" 
                    className={`text-white px-4 py-1 ${
                      userRole === 'volunteer' 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                        : 'bg-gradient-to-r from-blue-500 to-cyan-600'
                    }`}
                  >
                    {userRole === 'volunteer' ? (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Heritage Guardian
                      </>
                    ) : (
                      <>
                        <Globe className="h-4 w-4 mr-2" />
                        Heritage Explorer
                      </>
                    )}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Personal Information
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Email:</span>
                      <span className="text-sm">{user.email}</span>
                    </div>
                    
                    {userProfile?.location && (
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Location:</span>
                        <span className="text-sm">{userProfile.location}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Member since:</span>
                      <span className="text-sm">{joinedDate || 'Recently joined'}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Role:</span>
                      <Badge variant="outline">
                        {userRole === 'volunteer' ? 'Heritage Guardian' : 'Heritage Explorer'}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Bio Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    About
                  </h3>
                  
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-sm leading-relaxed">
                      {userProfile?.bio || 
                        (userRole === 'volunteer' 
                          ? "A dedicated heritage guardian committed to preserving India's rich cultural legacy for future generations."
                          : "An enthusiastic heritage explorer passionate about discovering and learning about India's incredible cultural treasures."
                        )
                      }
                    </p>
                  </div>
                  
                  {userProfile?.interests && userProfile.interests.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-2">Interests:</h4>
                      <div className="flex flex-wrap gap-2">
                        {userProfile.interests.map((interest, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Stats Section */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Trophy className="h-5 w-5 text-primary" />
                  {userRole === 'volunteer' ? 'Contribution Stats' : 'Exploration Journey'}
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {userRole === 'volunteer' ? (
                    <>
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{getVolunteerStats().sitesDocumented}</div>
                        <div className="text-xs text-muted-foreground">Sites Documented</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{getVolunteerStats().contributionsApproved}</div>
                        <div className="text-xs text-muted-foreground">Contributions Approved</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{getVolunteerStats().volunteersHelped}</div>
                        <div className="text-xs text-muted-foreground">Volunteers Helped</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">{getVolunteerStats().impactScore}</div>
                        <div className="text-xs text-muted-foreground">Impact Score</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{getTouristStats().sitesVisited}</div>
                        <div className="text-xs text-muted-foreground">Sites Visited</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{getTouristStats().photosShared}</div>
                        <div className="text-xs text-muted-foreground">Photos Shared</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{getTouristStats().reviewsWritten}</div>
                        <div className="text-xs text-muted-foreground">Reviews Written</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">{Math.round(getTouristStats().explorationProgress)}%</div>
                        <div className="text-xs text-muted-foreground">Exploration Progress</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Role-specific Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-primary" />
                  {userRole === 'volunteer' ? 'Guardian Journey' : 'Explorer Journey'}
                </h3>
                
                {userRole === 'volunteer' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Guardian Level Progress</span>
                        <span className="text-sm text-muted-foreground">{getVolunteerStats().guardianProgress}%</span>
                      </div>
                      <Progress value={getVolunteerStats().guardianProgress} className="h-2" />
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Specialization:</span>
                          <Badge variant="outline">{getVolunteerStats().specialization}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Current Project:</span>
                        </div>
                        <p className="text-sm text-muted-foreground ml-6">{getVolunteerStats().currentProject}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Award className="h-4 w-4 text-primary" />
                        Earned Badges
                      </h4>
                      <div className="space-y-2">
                        {getVolunteerStats().badges.map((badge, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm font-medium">{badge}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Explorer Level Progress</span>
                        <span className="text-sm text-muted-foreground">{getTouristStats().explorationProgress}%</span>
                      </div>
                      <Progress value={getTouristStats().explorationProgress} className="h-2" />
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span className="text-sm font-medium">Favorite Heritage:</span>
                          <Badge variant="outline">{getTouristStats().favoriteHeritage}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Travel Goal:</span>
                        </div>
                        <p className="text-sm text-muted-foreground ml-6">{getTouristStats().travelGoal}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Next Adventure
                      </h4>
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Camera className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-blue-700">{getTouristStats().nextDestination}</span>
                        </div>
                        <p className="text-sm text-blue-600">Plan your next heritage exploration!</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="border-t pt-6 flex flex-wrap gap-3 justify-center">
                <Button 
                  onClick={() => navigate(userRole === 'volunteer' ? '/volunteer-dashboard' : '/')}
                  className="bg-gradient-to-r from-primary to-orange-600 hover:from-primary/90 hover:to-orange-600/90"
                >
                  {userRole === 'volunteer' ? (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Go to Dashboard
                    </>
                  ) : (
                    <>
                      <Globe className="h-4 w-4 mr-2" />
                      Explore Heritage
                    </>
                  )}
                </Button>
                
                <Button variant="outline" onClick={() => navigate('/auth')}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('AboutMe component error:', error);
    return (
      <div className="min-h-screen flex items-center justify-center mt-16">
        <div className="text-center p-8 bg-red-50 rounded-lg max-w-md">
          <h2 className="text-xl font-bold text-red-800 mb-4">Error Loading About Me</h2>
          <p className="text-red-600 mb-4">There was an error loading the About Me page.</p>
          <p className="text-sm text-gray-600">Check the browser console for details.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
};

export default AboutMe;