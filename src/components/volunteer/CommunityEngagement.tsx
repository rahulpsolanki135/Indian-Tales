import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { 
  MessageSquare, 
  Users, 
  Bell, 
  Heart, 
  Share2, 
  Reply, 
  Search, 
  Filter,
  Plus,
  Send,
  UserPlus,
  AlertCircle,
  CheckCircle,
  Clock,
  ThumbsUp,
  MessageCircle,
  Bookmark,
  MapPin
} from 'lucide-react';

interface Message {
  id: string;
  type: 'admin_announcement' | 'collaboration_request' | 'comment_notification' | 'direct_message';
  from: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  };
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  isImportant: boolean;
  relatedItem?: {
    type: 'heritage_site' | 'blog_post' | 'contribution';
    id: string;
    title: string;
  };
}

interface CollaborationRequest {
  id: string;
  from: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  };
  project: string;
  description: string;
  skills_needed: string[];
  location: string;
  deadline?: string;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: string;
}

interface ForumPost {
  id: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
    badgeCount: number;
  };
  title: string;
  content: string;
  category: string;
  tags: string[];
  timestamp: string;
  likes: number;
  replies: number;
  isLiked: boolean;
  isBookmarked: boolean;
  lastActivity: string;
}

const CommunityEngagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [searchTerm, setSearchTerm] = useState('');
  const [messageFilter, setMessageFilter] = useState('all');
  const [isComposing, setIsComposing] = useState(false);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      type: 'admin_announcement',
      from: {
        id: 'admin1',
        name: 'Heritage Platform Team',
        avatar: '/api/placeholder/40/40',
        role: 'Administrator'
      },
      title: 'New Documentation Guidelines Released',
      content: 'We have updated our heritage site documentation guidelines. Please review the new photography standards and metadata requirements.',
      timestamp: '2024-10-01T10:00:00Z',
      isRead: false,
      isImportant: true
    },
    {
      id: '2',
      type: 'collaboration_request',
      from: {
        id: 'vol123',
        name: 'Priya Sharma',
        avatar: '/api/placeholder/40/40',
        role: 'Heritage Guardian'
      },
      title: 'Collaboration: Rajasthan Forts Documentation',
      content: 'Looking for volunteers to help document the forts of Rajasthan. Need expertise in Mughal architecture and local history.',
      timestamp: '2024-09-30T14:30:00Z',
      isRead: true,
      isImportant: false,
      relatedItem: {
        type: 'heritage_site',
        id: 'fort_raj_001',
        title: 'Mehrangarh Fort Documentation Project'
      }
    },
    {
      id: '3',
      type: 'comment_notification',
      from: {
        id: 'vol456',
        name: 'Rahul Kumar',
        avatar: '/api/placeholder/40/40',
        role: 'Heritage Explorer'
      },
      title: 'New comment on your Ajanta Caves post',
      content: 'Amazing documentation! The details about the Buddhist paintings are very comprehensive. Could you share more about the conservation efforts?',
      timestamp: '2024-09-29T16:45:00Z',
      isRead: true,
      isImportant: false,
      relatedItem: {
        type: 'blog_post',
        id: 'ajanta_caves_001',
        title: 'Ajanta Caves: A Journey Through Time'
      }
    }
  ]);

  const [collaborationRequests] = useState<CollaborationRequest[]>([
    {
      id: '1',
      from: {
        id: 'vol789',
        name: 'Dr. Meera Patel',
        avatar: '/api/placeholder/40/40',
        role: 'Heritage Specialist'
      },
      project: 'Tamil Nadu Temple Architecture Study',
      description: 'Comprehensive documentation of Chola and Pallava temple architecture across Tamil Nadu. Looking for volunteers with photography skills and knowledge of South Indian temple architecture.',
      skills_needed: ['Photography', 'Architecture Knowledge', 'Tamil Language', 'Historical Research'],
      location: 'Tamil Nadu, India',
      deadline: '2024-12-15',
      status: 'pending',
      timestamp: '2024-09-28T09:00:00Z'
    },
    {
      id: '2',
      from: {
        id: 'vol321',
        name: 'Arjun Singh',
        avatar: '/api/placeholder/40/40',
        role: 'Folk Culture Specialist'
      },
      project: 'Rajasthani Folk Tales Collection',
      description: 'Collecting and documenting traditional folk tales from rural Rajasthan. Need volunteers who can speak Hindi/Rajasthani and have experience with oral history documentation.',
      skills_needed: ['Hindi/Rajasthani Language', 'Audio Recording', 'Storytelling', 'Cultural Research'],
      location: 'Rajasthan, India',
      status: 'pending',
      timestamp: '2024-09-25T11:30:00Z'
    }
  ]);

  const [forumPosts] = useState<ForumPost[]>([
    {
      id: '1',
      author: {
        id: 'vol001',
        name: 'Kavya Nair',
        avatar: '/api/placeholder/40/40',
        role: 'Heritage Guardian',
        badgeCount: 5
      },
      title: 'Best practices for photographing heritage sites in monsoon',
      content: 'With the monsoon season here, many heritage sites present unique photography challenges. Here are some techniques I\'ve learned for capturing the beauty of our monuments during the rainy season...',
      category: 'Photography Tips',
      tags: ['photography', 'monsoon', 'techniques', 'weather'],
      timestamp: '2024-10-02T08:00:00Z',
      likes: 24,
      replies: 8,
      isLiked: false,
      isBookmarked: true,
      lastActivity: '2024-10-02T15:30:00Z'
    },
    {
      id: '2',
      author: {
        id: 'vol002',
        name: 'Vikram Rana',
        avatar: '/api/placeholder/40/40',
        role: 'Folk Culture Specialist',
        badgeCount: 3
      },
      title: 'Preserving oral traditions: Recording techniques for folk tales',
      content: 'Oral traditions are disappearing fast. Here\'s my guide to properly recording and documenting folk tales from elderly community members...',
      category: 'Documentation',
      tags: ['oral_history', 'folklore', 'recording', 'preservation'],
      timestamp: '2024-10-01T12:00:00Z',
      likes: 18,
      replies: 12,
      isLiked: true,
      isBookmarked: false,
      lastActivity: '2024-10-01T18:45:00Z'
    },
    {
      id: '3',
      author: {
        id: 'vol003',
        name: 'Anjali Reddy',
        avatar: '/api/placeholder/40/40',
        role: 'Heritage Explorer',
        badgeCount: 2
      },
      title: 'Need help: Identifying architectural style of unknown temple',
      content: 'Found this beautiful but undocumented temple in rural Karnataka. The architectural style seems unique. Can anyone help identify the period and influences?',
      category: 'Research Help',
      tags: ['architecture', 'temple', 'karnataka', 'identification'],
      timestamp: '2024-09-30T20:00:00Z',
      likes: 12,
      replies: 15,
      isLiked: false,
      isBookmarked: false,
      lastActivity: '2024-10-01T10:20:00Z'
    }
  ]);

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case 'admin_announcement': return <Bell className="h-4 w-4 text-blue-600" />;
      case 'collaboration_request': return <UserPlus className="h-4 w-4 text-green-600" />;
      case 'comment_notification': return <MessageCircle className="h-4 w-4 text-orange-600" />;
      case 'direct_message': return <MessageSquare className="h-4 w-4 text-purple-600" />;
      default: return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'declined': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = messageFilter === 'all' || 
                         (messageFilter === 'unread' && !message.isRead) ||
                         (messageFilter === 'important' && message.isImportant) ||
                         message.type === messageFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-orange-900">Community Engagement</h2>
          <p className="text-orange-700">Connect with fellow heritage enthusiasts and collaborators</p>
        </div>
        <Dialog open={isComposing} onOpenChange={setIsComposing}>
          <DialogTrigger asChild>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Plus className="h-4 w-4 mr-2" />
              New Message
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Compose Message</DialogTitle>
              <DialogDescription>Send a message to other volunteers or admins</DialogDescription>
            </DialogHeader>
            {/* Message composition form would go here */}
            <p className="text-sm text-gray-600">Message composition form would be implemented here</p>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm border border-orange-200">
          <TabsTrigger value="messages">
            Messages ({messages.filter(m => !m.isRead).length})
          </TabsTrigger>
          <TabsTrigger value="collaboration">
            Collaboration ({collaborationRequests.filter(r => r.status === 'pending').length})
          </TabsTrigger>
          <TabsTrigger value="forum">
            Forum ({forumPosts.length})
          </TabsTrigger>
          <TabsTrigger value="feedback">
            Feedback
          </TabsTrigger>
        </TabsList>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-4">
          {/* Search and Filters */}
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search messages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={messageFilter} onValueChange={setMessageFilter}>
                    <SelectTrigger className="w-[160px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Messages</SelectItem>
                      <SelectItem value="unread">Unread</SelectItem>
                      <SelectItem value="important">Important</SelectItem>
                      <SelectItem value="admin_announcement">Announcements</SelectItem>
                      <SelectItem value="collaboration_request">Collaboration</SelectItem>
                      <SelectItem value="comment_notification">Comments</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Messages List */}
          <div className="space-y-3">
            {filteredMessages.map((message) => (
              <Card key={message.id} className={`border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow ${!message.isRead ? 'border-l-4 border-l-orange-500' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={message.from.avatar} />
                      <AvatarFallback>{message.from.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            {getMessageTypeIcon(message.type)}
                            <h4 className={`font-medium ${!message.isRead ? 'font-bold' : ''}`}>
                              {message.title}
                            </h4>
                            {message.isImportant && (
                              <Badge className="bg-red-100 text-red-800">Important</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">
                            From: {message.from.name} • {message.from.role}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(message.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3 line-clamp-2">{message.content}</p>
                      {message.relatedItem && (
                        <div className="bg-orange-50 p-2 rounded-lg mb-3">
                          <p className="text-xs text-orange-600 mb-1">Related to:</p>
                          <p className="text-sm font-medium text-orange-800">{message.relatedItem.title}</p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Reply className="h-3 w-3 mr-1" />
                          Reply
                        </Button>
                        {!message.isRead && (
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Mark Read
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Collaboration Tab */}
        <TabsContent value="collaboration" className="space-y-4">
          <div className="space-y-4">
            {collaborationRequests.map((request) => (
              <Card key={request.id} className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={request.from.avatar} />
                        <AvatarFallback>{request.from.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{request.project}</CardTitle>
                        <p className="text-sm text-orange-600">
                          by {request.from.name} • {request.from.role}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{request.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Skills Needed:</h5>
                      <div className="flex flex-wrap gap-1">
                        {request.skills_needed.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Location:</h5>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {request.location}
                      </p>
                      {request.deadline && (
                        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3" />
                          Deadline: {new Date(request.deadline).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>

                  {request.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Accept Request
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Ask Questions
                      </Button>
                      <Button variant="outline" className="text-red-600 hover:text-red-700">
                        Decline
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Forum Tab */}
        <TabsContent value="forum" className="space-y-4">
          <div className="space-y-4">
            {forumPosts.map((post) => (
              <Card key={post.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={post.author.avatar} />
                      <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1">{post.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span>{post.author.name}</span>
                            <Badge variant="outline" className="text-xs">{post.author.role}</Badge>
                            <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                            <span>• {new Date(post.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Bookmark className={`h-4 w-4 ${post.isBookmarked ? 'fill-current text-orange-600' : ''}`} />
                        </Button>
                      </div>
                      
                      <p className="text-sm text-gray-700 mb-3 line-clamp-2">{post.content}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <button className={`flex items-center gap-1 hover:text-orange-600 ${post.isLiked ? 'text-orange-600' : ''}`}>
                            <ThumbsUp className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                            {post.likes}
                          </button>
                          <button className="flex items-center gap-1 hover:text-orange-600">
                            <MessageCircle className="h-4 w-4" />
                            {post.replies}
                          </button>
                          <span className="text-xs">
                            Last activity: {new Date(post.lastActivity).toLocaleDateString()}
                          </span>
                        </div>
                        <Button size="sm" variant="outline">
                          <Reply className="h-3 w-3 mr-1" />
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Feedback Tab */}
        <TabsContent value="feedback">
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Feedback & Comments
              </CardTitle>
              <CardDescription>
                Comments and feedback on your contributions from the community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No recent feedback</h3>
                <p className="text-gray-600">
                  Feedback and comments on your contributions will appear here
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityEngagement;