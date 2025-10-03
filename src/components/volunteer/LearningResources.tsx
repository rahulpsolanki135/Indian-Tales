import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { 
  BookOpen, 
  Camera, 
  FileText, 
  Video, 
  Headphones,
  Download,
  Search,
  Filter,
  Play,
  CheckCircle,
  Clock,
  Star,
  Users,
  Award,
  Link,
  Eye,
  ThumbsUp
} from 'lucide-react';

interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'video' | 'audio' | 'document' | 'interactive' | 'webinar';
  category: 'photography' | 'documentation' | 'research' | 'cultural_sensitivity' | 'technical' | 'history';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  author: string;
  rating: number;
  views: number;
  isCompleted: boolean;
  isFavorite: boolean;
  tags: string[];
  url?: string;
  downloadUrl?: string;
  thumbnailUrl?: string;
  createdDate: string;
}

interface TrainingModule {
  id: string;
  title: string;
  description: string;
  lessons: {
    id: string;
    title: string;
    duration: string;
    isCompleted: boolean;
    type: 'video' | 'reading' | 'quiz' | 'practical' | 'interactive';
  }[];
  progress: number;
  certificateAvailable: boolean;
  estimatedTime: string;
  prerequisites: string[];
}

const LearningResources: React.FC = () => {
  const [activeTab, setActiveTab] = useState('guidelines');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const [resources] = useState<LearningResource[]>([
    {
      id: '1',
      title: 'Heritage Photography: Composition and Lighting',
      description: 'Comprehensive guide to photographing heritage sites with proper composition techniques and lighting considerations.',
      type: 'guide',
      category: 'photography',
      difficulty: 'intermediate',
      duration: '45 min read',
      author: 'Dr. Priya Sharma',
      rating: 4.8,
      views: 1247,
      isCompleted: true,
      isFavorite: true,
      tags: ['photography', 'composition', 'lighting', 'heritage'],
      thumbnailUrl: '/api/placeholder/300/200',
      createdDate: '2024-09-15'
    },
    {
      id: '2',
      title: 'Digital Archive Best Practices',
      description: 'Learn how to properly organize, tag, and preserve digital heritage content for long-term accessibility.',
      type: 'video',
      category: 'technical',
      difficulty: 'beginner',
      duration: '32 minutes',
      author: 'Heritage Tech Team',
      rating: 4.6,
      views: 892,
      isCompleted: false,
      isFavorite: false,
      tags: ['digital', 'archiving', 'metadata', 'preservation'],
      url: '/videos/digital-archive-best-practices.mp4',
      thumbnailUrl: '/api/placeholder/300/200',
      createdDate: '2024-08-20'
    },
    {
      id: '3',
      title: 'Cultural Sensitivity in Heritage Documentation',
      description: 'Important guidelines for respectful documentation of sacred sites and cultural practices.',
      type: 'document',
      category: 'cultural_sensitivity',
      difficulty: 'beginner',
      duration: '20 min read',
      author: 'Cultural Ethics Committee',
      rating: 4.9,
      views: 2156,
      isCompleted: true,
      isFavorite: true,
      tags: ['ethics', 'culture', 'respect', 'guidelines'],
      downloadUrl: '/documents/cultural-sensitivity-guide.pdf',
      thumbnailUrl: '/api/placeholder/300/200',
      createdDate: '2024-07-10'
    },
    {
      id: '4',
      title: 'Interview Techniques for Oral History',
      description: 'Master the art of conducting interviews with elderly community members to preserve oral traditions.',
      type: 'audio',
      category: 'documentation',
      difficulty: 'intermediate',
      duration: '28 minutes',
      author: 'Rashid Ali',
      rating: 4.7,
      views: 654,
      isCompleted: false,
      isFavorite: false,
      tags: ['interviews', 'oral_history', 'recording', 'techniques'],
      url: '/audio/interview-techniques.mp3',
      thumbnailUrl: '/api/placeholder/300/200',
      createdDate: '2024-06-25'
    },
    {
      id: '5',
      title: 'Archaeological Research Methods',
      description: 'Introduction to archaeological research methodologies for heritage site documentation.',
      type: 'webinar',
      category: 'research',
      difficulty: 'advanced',
      duration: '90 minutes',
      author: 'Archaeological Society of India',
      rating: 4.5,
      views: 423,
      isCompleted: false,
      isFavorite: true,
      tags: ['archaeology', 'research', 'methodology', 'academic'],
      url: '/webinars/archaeological-methods.mp4',
      thumbnailUrl: '/api/placeholder/300/200',
      createdDate: '2024-05-30'
    }
  ]);

  const [trainingModules] = useState<TrainingModule[]>([
    {
      id: '1',
      title: 'Heritage Photography Fundamentals',
      description: 'Complete course covering all aspects of heritage site photography, from equipment selection to post-processing.',
      lessons: [
        { id: '1', title: 'Camera Equipment for Heritage Sites', duration: '15 min', isCompleted: true, type: 'video' },
        { id: '2', title: 'Composition Techniques', duration: '20 min', isCompleted: true, type: 'video' },
        { id: '3', title: 'Lighting and Weather Considerations', duration: '18 min', isCompleted: true, type: 'video' },
        { id: '4', title: 'Post-Processing Workflow', duration: '25 min', isCompleted: false, type: 'video' },
        { id: '5', title: 'Knowledge Check', duration: '10 min', isCompleted: false, type: 'quiz' }
      ],
      progress: 60,
      certificateAvailable: true,
      estimatedTime: '2-3 hours',
      prerequisites: []
    },
    {
      id: '2',
      title: 'Cultural Documentation Ethics',
      description: 'Essential training on ethical considerations when documenting cultural heritage and sacred sites.',
      lessons: [
        { id: '1', title: 'Understanding Cultural Sensitivity', duration: '12 min', isCompleted: true, type: 'reading' },
        { id: '2', title: 'Permission and Consent Protocols', duration: '15 min', isCompleted: false, type: 'reading' },
        { id: '3', title: 'Sacred Site Guidelines', duration: '20 min', isCompleted: false, type: 'video' },
        { id: '4', title: 'Case Studies and Examples', duration: '18 min', isCompleted: false, type: 'interactive' },
        { id: '5', title: 'Certification Assessment', duration: '15 min', isCompleted: false, type: 'quiz' }
      ],
      progress: 15,
      certificateAvailable: true,
      estimatedTime: '1.5-2 hours',
      prerequisites: []
    },
    {
      id: '3',
      title: 'Advanced Research Techniques',
      description: 'Advanced methods for historical research and cross-referencing sources for heritage documentation.',
      lessons: [
        { id: '1', title: 'Primary Source Research', duration: '25 min', isCompleted: false, type: 'reading' },
        { id: '2', title: 'Digital Archives Navigation', duration: '30 min', isCompleted: false, type: 'interactive' },
        { id: '3', title: 'Cross-referencing Methods', duration: '22 min', isCompleted: false, type: 'video' },
        { id: '4', title: 'Citation and Attribution', duration: '18 min', isCompleted: false, type: 'reading' },
        { id: '5', title: 'Research Project', duration: '60 min', isCompleted: false, type: 'practical' }
      ],
      progress: 0,
      certificateAvailable: true,
      estimatedTime: '3-4 hours',
      prerequisites: ['Basic Documentation Skills']
    }
  ]);

  const getResourceTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return <BookOpen className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'audio': return <Headphones className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      case 'interactive': return <Play className="h-4 w-4" />;
      case 'webinar': return <Users className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getResourceTypeColor = (type: string) => {
    switch (type) {
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'video': return 'bg-red-100 text-red-800';
      case 'audio': return 'bg-green-100 text-green-800';
      case 'document': return 'bg-gray-100 text-gray-800';
      case 'interactive': return 'bg-purple-100 text-purple-800';
      case 'webinar': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLessonTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'reading': return <BookOpen className="h-4 w-4" />;
      case 'quiz': return <Award className="h-4 w-4" />;
      case 'practical': return <Camera className="h-4 w-4" />;
      case 'interactive': return <Play className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || resource.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'all' || resource.difficulty === difficultyFilter;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-orange-900">Learning Resources</h2>
          <p className="text-orange-700">Build your heritage documentation skills with our comprehensive resources</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">
            {resources.filter(r => r.isCompleted).length} Completed
          </Badge>
          <Badge className="bg-blue-100 text-blue-800">
            {resources.filter(r => r.isFavorite).length} Favorites
          </Badge>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm border border-orange-200">
          <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
          <TabsTrigger value="training">Training Modules</TabsTrigger>
          <TabsTrigger value="resources">All Resources</TabsTrigger>
          <TabsTrigger value="favorites">My Favorites</TabsTrigger>
        </TabsList>

        {/* Guidelines Tab */}
        <TabsContent value="guidelines" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Start Guide */}
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Quick Start Guide
                </CardTitle>
                <CardDescription>Essential guidelines for new volunteers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-orange-50">
                    <Camera className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-orange-900">Photography Guidelines</h4>
                      <p className="text-sm text-orange-700">Equipment recommendations, composition tips, and lighting techniques for heritage sites.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50">
                    <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Documentation Standards</h4>
                      <p className="text-sm text-blue-700">Metadata requirements, file naming conventions, and archival best practices.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50">
                    <Users className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-900">Cultural Sensitivity</h4>
                      <p className="text-sm text-green-700">Respectful approaches to documenting sacred sites and cultural practices.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Resources */}
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Featured Resources
                </CardTitle>
                <CardDescription>Must-read guides for heritage volunteers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {resources.filter(r => r.rating >= 4.8).slice(0, 3).map((resource) => (
                    <div key={resource.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                      <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        {getResourceTypeIcon(resource.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">{resource.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-current text-yellow-500" />
                            {resource.rating}
                          </span>
                          <span>•</span>
                          <span>{resource.duration}</span>
                          <span>•</span>
                          <Badge className={getDifficultyColor(resource.difficulty)} variant="outline">
                            {resource.difficulty}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Training Modules Tab */}
        <TabsContent value="training" className="space-y-4">
          <div className="space-y-6">
            {trainingModules.map((module) => (
              <Card key={module.id} className="border-orange-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <CardDescription className="mt-1">{module.description}</CardDescription>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {module.estimatedTime}
                        </span>
                        <span>{module.lessons.length} lessons</span>
                        {module.certificateAvailable && (
                          <Badge className="bg-purple-100 text-purple-800">
                            <Award className="h-3 w-3 mr-1" />
                            Certificate
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-orange-600">{module.progress}%</div>
                      <div className="text-sm text-gray-600">Complete</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Progress Bar */}
                  <div className="mb-6">
                    <Progress value={module.progress} className="h-2" />
                  </div>

                  {/* Prerequisites */}
                  {module.prerequisites.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Prerequisites:</h4>
                      <div className="flex flex-wrap gap-1">
                        {module.prerequisites.map((prerequisite, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {prerequisite}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Lessons */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900 mb-3">Lessons:</h4>
                    {module.lessons.map((lesson, index) => (
                      <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200">
                        <div className="flex-shrink-0">
                          {lesson.isCompleted ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center text-xs font-medium text-gray-600">
                              {index + 1}
                            </div>
                          )}
                        </div>
                        <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          {getLessonTypeIcon(lesson.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-gray-900">{lesson.title}</h5>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span>{lesson.duration}</span>
                            <span>•</span>
                            <Badge variant="outline" className="text-xs capitalize">
                              {lesson.type}
                            </Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" disabled={lesson.isCompleted}>
                          {lesson.isCompleted ? 'Completed' : 'Start'}
                        </Button>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-6">
                    <Button className="bg-orange-600 hover:bg-orange-700">
                      {module.progress > 0 ? 'Continue Training' : 'Start Training'}
                    </Button>
                    {module.progress === 100 && module.certificateAvailable && (
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download Certificate
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* All Resources Tab */}
        <TabsContent value="resources" className="space-y-4">
          {/* Search and Filters */}
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search resources..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[160px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="documentation">Documentation</SelectItem>
                      <SelectItem value="research">Research</SelectItem>
                      <SelectItem value="cultural_sensitivity">Cultural Sensitivity</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="history">History</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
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

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getResourceTypeIcon(resource.type)}
                      <Badge className={getResourceTypeColor(resource.type)}>
                        {resource.type}
                      </Badge>
                    </div>
                    <Badge className={getDifficultyColor(resource.difficulty)}>
                      {resource.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>By {resource.author}</span>
                      <span>{resource.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm font-medium">{resource.rating}</span>
                        <span className="text-sm text-gray-500">({resource.views} views)</span>
                      </div>
                      {resource.isCompleted && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                    {resource.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{resource.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700">
                      <Play className="h-3 w-3 mr-1" />
                      {resource.isCompleted ? 'Review' : 'Start'}
                    </Button>
                    {resource.downloadUrl && (
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3" />
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <ThumbsUp className={`h-3 w-3 ${resource.isFavorite ? 'fill-current text-orange-600' : ''}`} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Favorites Tab */}
        <TabsContent value="favorites" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.filter(r => r.isFavorite).map((resource) => (
              <Card key={resource.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getResourceTypeIcon(resource.type)}
                      <Badge className={getResourceTypeColor(resource.type)}>
                        {resource.type}
                      </Badge>
                    </div>
                    <Badge className={getDifficultyColor(resource.difficulty)}>
                      {resource.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>By {resource.author}</span>
                      <span>{resource.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm font-medium">{resource.rating}</span>
                      </div>
                      {resource.isCompleted && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700">
                      <Play className="h-3 w-3 mr-1" />
                      {resource.isCompleted ? 'Review' : 'Start'}
                    </Button>
                    <Button size="sm" variant="outline">
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LearningResources;