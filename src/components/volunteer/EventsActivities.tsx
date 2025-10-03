import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Calendar } from '../ui/calendar';
import { Progress } from '../ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Users, 
  Clock, 
  Star,
  Camera,
  BookOpen,
  Mountain,
  Sparkles,
  Award,
  Download,
  Search,
  Filter,
  Plus,
  CheckCircle,
  UserCheck,
  Trophy,
  Medal,
  Target
} from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  type: 'workshop' | 'heritage_walk' | 'festival_documentation' | 'training' | 'exhibition';
  date: string;
  time: string;
  location: string;
  organizer: string;
  maxParticipants: number;
  currentParticipants: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'all';
  skills: string[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  isRegistered: boolean;
  registrationDeadline?: string;
  cost: number;
  imageUrl?: string;
}

interface Participation {
  id: string;
  eventId: string;
  eventTitle: string;
  date: string;
  role: 'participant' | 'volunteer' | 'organizer';
  status: 'attended' | 'no_show' | 'cancelled';
  rating?: number;
  feedback?: string;
  certificateUrl?: string;
  skillsLearned: string[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'participation' | 'skill' | 'contribution' | 'leadership';
  earnedDate: string;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
  points: number;
}

const EventsActivities: React.FC = () => {
  const [activeTab, setActiveTab] = useState('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [eventFilter, setEventFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('all');

  const [events] = useState<Event[]>([
    {
      id: '1',
      title: 'Heritage Photography Workshop',
      description: 'Learn advanced techniques for photographing heritage sites, including composition, lighting, and equipment tips.',
      type: 'workshop',
      date: '2024-10-05',
      time: '09:00',
      location: 'India Gate, New Delhi',
      organizer: 'Photography Guild India',
      maxParticipants: 25,
      currentParticipants: 18,
      skillLevel: 'intermediate',
      skills: ['Photography', 'Digital Editing', 'Composition'],
      status: 'upcoming',
      isRegistered: true,
      registrationDeadline: '2024-10-03',
      cost: 500,
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: '2',
      title: 'Durga Puja Festival Documentation',
      description: 'Join us in documenting the traditional Durga Puja celebrations across Kolkata\'s famous pandals.',
      type: 'festival_documentation',
      date: '2024-10-08',
      time: '06:00',
      location: 'Kolkata, West Bengal',
      organizer: 'Bengal Heritage Society',
      maxParticipants: 20,
      currentParticipants: 12,
      skillLevel: 'all',
      skills: ['Cultural Documentation', 'Photography', 'Interviewing'],
      status: 'upcoming',
      isRegistered: false,
      registrationDeadline: '2024-10-06',
      cost: 0,
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: '3',
      title: 'Hampi Heritage Walk',
      description: 'Guided walk through the ruins of Vijayanagara Empire with expert historians and archaeologists.',
      type: 'heritage_walk',
      date: '2024-10-12',
      time: '07:00',
      location: 'Hampi, Karnataka',
      organizer: 'Archaeological Society of India',
      maxParticipants: 15,
      currentParticipants: 15,
      skillLevel: 'all',
      skills: ['History', 'Architecture', 'Walking'],
      status: 'upcoming',
      isRegistered: false,
      registrationDeadline: '2024-10-10',
      cost: 1200,
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: '4',
      title: 'Digital Archive Management Training',
      description: 'Learn how to properly catalog and preserve digital heritage content using modern archival techniques.',
      type: 'training',
      date: '2024-09-25',
      time: '14:00',
      location: 'Online',
      organizer: 'Digital Heritage Foundation',
      maxParticipants: 50,
      currentParticipants: 45,
      skillLevel: 'beginner',
      skills: ['Digital Archiving', 'Metadata', 'Database Management'],
      status: 'completed',
      isRegistered: true,
      cost: 0
    }
  ]);

  const [participationHistory] = useState<Participation[]>([
    {
      id: '1',
      eventId: '4',
      eventTitle: 'Digital Archive Management Training',
      date: '2024-09-25',
      role: 'participant',
      status: 'attended',
      rating: 5,
      feedback: 'Excellent training! Very comprehensive coverage of digital archival practices.',
      certificateUrl: '/certificates/digital-archive-cert.pdf',
      skillsLearned: ['Digital Archiving', 'Metadata Standards', 'Database Design']
    },
    {
      id: '2',
      eventId: 'past_event_1',
      eventTitle: 'Rajasthani Folk Music Documentation Workshop',
      date: '2024-08-15',
      role: 'volunteer',
      status: 'attended',
      rating: 4,
      feedback: 'Great experience working with traditional musicians and learning recording techniques.',
      skillsLearned: ['Audio Recording', 'Cultural Research', 'Interview Techniques']
    },
    {
      id: '3',
      eventId: 'past_event_2',
      eventTitle: 'Temple Architecture Study Tour',
      date: '2024-07-20',
      role: 'participant',
      status: 'attended',
      rating: 5,
      certificateUrl: '/certificates/architecture-study-cert.pdf',
      skillsLearned: ['Architecture Analysis', 'Historical Research', 'Photography']
    }
  ]);

  const [achievements] = useState<Achievement[]>([
    {
      id: '1',
      title: 'Event Enthusiast',
      description: 'Attended 5 heritage events',
      icon: <Calendar className="h-6 w-6" />,
      category: 'participation',
      earnedDate: '2024-09-25',
      level: 'bronze',
      points: 100
    },
    {
      id: '2',
      title: 'Workshop Graduate',
      description: 'Completed 3 skill-building workshops',
      icon: <BookOpen className="h-6 w-6" />,
      category: 'skill',
      earnedDate: '2024-08-15',
      level: 'silver',
      points: 250
    },
    {
      id: '3',
      title: 'Heritage Explorer',
      description: 'Participated in heritage walks across 3 states',
      icon: <Mountain className="h-6 w-6" />,
      category: 'participation',
      earnedDate: '2024-07-20',
      level: 'gold',
      points: 500
    }
  ]);

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'workshop': return <Camera className="h-4 w-4" />;
      case 'heritage_walk': return <MapPin className="h-4 w-4" />;
      case 'festival_documentation': return <Sparkles className="h-4 w-4" />;
      case 'training': return <BookOpen className="h-4 w-4" />;
      case 'exhibition': return <Star className="h-4 w-4" />;
      default: return <CalendarIcon className="h-4 w-4" />;
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'workshop': return 'bg-blue-100 text-blue-800';
      case 'heritage_walk': return 'bg-green-100 text-green-800';
      case 'festival_documentation': return 'bg-purple-100 text-purple-800';
      case 'training': return 'bg-orange-100 text-orange-800';
      case 'exhibition': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      case 'all': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAchievementIcon = (level: string) => {
    switch (level) {
      case 'bronze': return <Medal className="h-6 w-6 text-amber-600" />;
      case 'silver': return <Medal className="h-6 w-6 text-gray-400" />;
      case 'gold': return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 'platinum': return <Trophy className="h-6 w-6 text-purple-500" />;
      default: return <Award className="h-6 w-6" />;
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = eventFilter === 'all' || event.type === eventFilter;
    const matchesSkill = skillFilter === 'all' || event.skillLevel === skillFilter || event.skillLevel === 'all';
    return matchesSearch && matchesType && matchesSkill;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-orange-900">Events & Activities</h2>
          <p className="text-orange-700">Participate in heritage preservation activities and build your skills</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-100 text-orange-800">
            {participationHistory.length} Events Attended
          </Badge>
          <Badge className="bg-green-100 text-green-800">
            {achievements.length} Achievements
          </Badge>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm border border-orange-200">
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({events.filter(e => e.status === 'upcoming').length})</TabsTrigger>
          <TabsTrigger value="history">My History</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        {/* Calendar Tab */}
        <TabsContent value="calendar" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar Widget */}
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Event Calendar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>Events scheduled for the coming weeks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {events.filter(e => e.status === 'upcoming').slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-center gap-4 p-4 rounded-lg border border-orange-200 bg-orange-50/30">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            {getEventTypeIcon(event.type)}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{event.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <CalendarIcon className="h-3 w-3" />
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {event.currentParticipants}/{event.maxParticipants}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                          {event.isRegistered ? 'Registered' : 'Register'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Upcoming Events Tab */}
        <TabsContent value="upcoming" className="space-y-4">
          {/* Search and Filters */}
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search events..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={eventFilter} onValueChange={setEventFilter}>
                    <SelectTrigger className="w-[160px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="workshop">Workshops</SelectItem>
                      <SelectItem value="heritage_walk">Heritage Walks</SelectItem>
                      <SelectItem value="festival_documentation">Festivals</SelectItem>
                      <SelectItem value="training">Training</SelectItem>
                      <SelectItem value="exhibition">Exhibitions</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={skillFilter} onValueChange={setSkillFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Events Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredEvents.filter(e => e.status === 'upcoming').map((event) => (
              <Card key={event.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getEventTypeIcon(event.type)}
                      <Badge className={getEventTypeColor(event.type)}>
                        {event.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    <Badge className={getSkillLevelColor(event.skillLevel)}>
                      {event.skillLevel}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString()} at {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      {event.currentParticipants}/{event.maxParticipants} participants
                    </div>
                    {event.cost > 0 && (
                      <div className="text-sm font-medium text-orange-700">
                        Cost: ₹{event.cost}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Skills covered:</p>
                    <div className="flex flex-wrap gap-1">
                      {event.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Registration Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Registration</span>
                      <span>{Math.round((event.currentParticipants / event.maxParticipants) * 100)}% full</span>
                    </div>
                    <Progress value={(event.currentParticipants / event.maxParticipants) * 100} className="h-2" />
                  </div>

                  <div className="flex gap-2">
                    {event.isRegistered ? (
                      <Button className="flex-1" disabled>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Registered
                      </Button>
                    ) : event.currentParticipants >= event.maxParticipants ? (
                      <Button className="flex-1" disabled>
                        Event Full
                      </Button>
                    ) : (
                      <Button className="flex-1 bg-orange-600 hover:bg-orange-700">
                        <UserCheck className="h-4 w-4 mr-2" />
                        Register
                      </Button>
                    )}
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <div className="space-y-4">
            {participationHistory.map((participation) => (
              <Card key={participation.id} className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">{participation.eventTitle}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{new Date(participation.date).toLocaleDateString()}</span>
                        <Badge variant="outline">{participation.role}</Badge>
                        <Badge className={participation.status === 'attended' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {participation.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                    {participation.rating && (
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < participation.rating! ? 'fill-current text-yellow-500' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    )}
                  </div>

                  {participation.skillsLearned.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Skills learned:</p>
                      <div className="flex flex-wrap gap-1">
                        {participation.skillsLearned.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {participation.feedback && (
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">Your feedback:</p>
                      <p className="text-sm text-gray-600 italic">"{participation.feedback}"</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {participation.certificateUrl && (
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Certificate
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      View Event Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className="border-orange-200 bg-white/80 backdrop-blur-sm text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {getAchievementIcon(achievement.level)}
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-sm text-gray-600 mb-4">{achievement.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge className={`${achievement.level === 'gold' || achievement.level === 'platinum' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                      {achievement.level}
                    </Badge>
                    <div className="text-sm text-orange-600 font-medium">
                      +{achievement.points} pts
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Earned: {new Date(achievement.earnedDate).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievement Progress */}
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Progress Towards Next Achievement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Community Leader</span>
                    <span className="text-sm text-gray-600">7/10 volunteers helped</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Master Documentarian</span>
                    <span className="text-sm text-gray-600">23/50 contributions</span>
                  </div>
                  <Progress value={46} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Event Organizer</span>
                    <span className="text-sm text-gray-600">0/1 events organized</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EventsActivities;