import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { 
  FileText, 
  MapPin, 
  Camera, 
  Calendar, 
  Upload, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

interface Contribution {
  id: string;
  type: 'heritage_site' | 'folklore' | 'festival' | 'blog_post';
  title: string;
  description: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  dateCreated: string;
  dateModified: string;
  views: number;
  location?: string;
  tags: string[];
  imageUrl?: string;
}

interface ContributionFormData {
  type: string;
  title: string;
  description: string;
  location: string;
  state: string;
  category: string;
  historicalPeriod: string;
  tags: string;
  images: FileList | null;
}

const MyContributions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddingContribution, setIsAddingContribution] = useState(false);
  const [formData, setFormData] = useState<ContributionFormData>({
    type: '',
    title: '',
    description: '',
    location: '',
    state: '',
    category: '',
    historicalPeriod: '',
    tags: '',
    images: null
  });

  const [contributions] = useState<Contribution[]>([
    {
      id: '1',
      type: 'heritage_site',
      title: 'Chhatrapati Shivaji Terminus',
      description: 'Victorian Gothic Revival architecture railway station in Mumbai, a UNESCO World Heritage Site.',
      status: 'approved',
      dateCreated: '2024-09-15',
      dateModified: '2024-09-20',
      views: 245,
      location: 'Mumbai, Maharashtra',
      tags: ['architecture', 'railway', 'unesco', 'victorian'],
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: '2',
      type: 'folklore',
      title: 'The Legend of Prithviraj Chauhan',
      description: 'Traditional tale of the brave Rajput king and his legendary battles.',
      status: 'pending',
      dateCreated: '2024-09-28',
      dateModified: '2024-09-28',
      views: 12,
      location: 'Rajasthan',
      tags: ['legend', 'rajput', 'medieval', 'warrior']
    },
    {
      id: '3',
      type: 'festival',
      title: 'Durga Puja Celebration Traditions',
      description: 'Detailed documentation of traditional Durga Puja celebrations in Bengal.',
      status: 'approved',
      dateCreated: '2024-09-10',
      dateModified: '2024-09-12',
      views: 189,
      location: 'West Bengal',
      tags: ['festival', 'durga', 'bengal', 'tradition']
    },
    {
      id: '4',
      type: 'blog_post',
      title: 'Hidden Gems of Hampi',
      description: 'Exploring lesser-known temples and ruins in the ancient city of Hampi.',
      status: 'draft',
      dateCreated: '2024-10-01',
      dateModified: '2024-10-02',
      views: 0,
      location: 'Karnataka',
      tags: ['hampi', 'temples', 'ruins', 'karnataka']
    },
    {
      id: '5',
      type: 'heritage_site',
      title: 'Ajanta Caves Documentation',
      description: 'Comprehensive photographic documentation of Buddhist cave paintings.',
      status: 'rejected',
      dateCreated: '2024-08-20',
      dateModified: '2024-08-25',
      views: 78,
      location: 'Maharashtra',
      tags: ['buddhist', 'caves', 'paintings', 'ancient']
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'draft': return <AlertCircle className="h-4 w-4 text-gray-600" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'heritage_site': return <MapPin className="h-4 w-4" />;
      case 'folklore': return <FileText className="h-4 w-4" />;
      case 'festival': return <Calendar className="h-4 w-4" />;
      case 'blog_post': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'heritage_site': return 'Heritage Site';
      case 'folklore': return 'Folklore';
      case 'festival': return 'Festival';
      case 'blog_post': return 'Blog Post';
      default: return type;
    }
  };

  const filteredContributions = contributions.filter(contribution => {
    const matchesSearch = contribution.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contribution.status === statusFilter;
    const matchesType = activeTab === 'all' || contribution.type === activeTab;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleInputChange = (field: keyof ContributionFormData, value: string | FileList) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Submitting contribution:', formData);
    setIsAddingContribution(false);
    setFormData({
      type: '',
      title: '',
      description: '',
      location: '',
      state: '',
      category: '',
      historicalPeriod: '',
      tags: '',
      images: null
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-orange-900">My Contributions</h2>
          <p className="text-orange-700">Manage your heritage documentation and submissions</p>
        </div>
        <Dialog open={isAddingContribution} onOpenChange={setIsAddingContribution}>
          <DialogTrigger asChild>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Contribution
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Contribution</DialogTitle>
              <DialogDescription>
                Document heritage sites, folklore, festivals, or create blog posts
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Contribution Type</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="heritage_site">Heritage Site</SelectItem>
                      <SelectItem value="folklore">Folklore & Stories</SelectItem>
                      <SelectItem value="festival">Festival & Traditions</SelectItem>
                      <SelectItem value="blog_post">Blog Post</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="fort">Fort</SelectItem>
                      <SelectItem value="palace">Palace</SelectItem>
                      <SelectItem value="monument">Monument</SelectItem>
                      <SelectItem value="museum">Museum</SelectItem>
                      <SelectItem value="archaeological_site">Archaeological Site</SelectItem>
                      <SelectItem value="natural_site">Natural Site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter title"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Provide detailed description..."
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="City, Location"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    placeholder="State name"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="historicalPeriod">Historical Period</Label>
                <Input
                  id="historicalPeriod"
                  value={formData.historicalPeriod}
                  onChange={(e) => handleInputChange('historicalPeriod', e.target.value)}
                  placeholder="e.g., Mughal Era, Medieval Period"
                />
              </div>

              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => handleInputChange('tags', e.target.value)}
                  placeholder="heritage, architecture, mughal, delhi"
                />
              </div>

              <div>
                <Label htmlFor="images">Images</Label>
                <Input
                  id="images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleInputChange('images', e.target.files)}
                  className="cursor-pointer"
                />
                <p className="text-sm text-gray-600 mt-1">Upload multiple images (max 10MB each)</p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddingContribution(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                  Submit Contribution
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters and Search */}
      <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search contributions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contribution Type Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm border border-orange-200">
          <TabsTrigger value="all">All ({contributions.length})</TabsTrigger>
          <TabsTrigger value="heritage_site">Sites ({contributions.filter(c => c.type === 'heritage_site').length})</TabsTrigger>
          <TabsTrigger value="folklore">Folklore ({contributions.filter(c => c.type === 'folklore').length})</TabsTrigger>
          <TabsTrigger value="festival">Festivals ({contributions.filter(c => c.type === 'festival').length})</TabsTrigger>
          <TabsTrigger value="blog_post">Blogs ({contributions.filter(c => c.type === 'blog_post').length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredContributions.length === 0 ? (
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No contributions found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Try adjusting your search or filters' 
                    : 'Start documenting heritage sites and cultural stories'
                  }
                </p>
                <Button onClick={() => setIsAddingContribution(true)} className="bg-orange-600 hover:bg-orange-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Contribution
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContributions.map((contribution) => (
                <Card key={contribution.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(contribution.type)}
                        <Badge variant="outline" className="text-xs">
                          {getTypeLabel(contribution.type)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(contribution.status)}
                        <Badge className={`text-xs ${getStatusColor(contribution.status)}`}>
                          {contribution.status}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{contribution.title}</CardTitle>
                    {contribution.location && (
                      <p className="text-sm text-orange-600 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {contribution.location}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                      {contribution.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {contribution.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {contribution.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{contribution.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>Created: {new Date(contribution.dateCreated).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {contribution.views}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MyContributions;