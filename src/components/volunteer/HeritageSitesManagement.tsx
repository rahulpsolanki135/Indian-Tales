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
import { Progress } from '../ui/progress';
import { 
  MapPin, 
  Camera, 
  Upload, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  AlertTriangle,
  Star,
  Users,
  Calendar,
  Image,
  Video,
  Mic,
  Plus,
  ExternalLink
} from 'lucide-react';

interface HeritageSite {
  id: string;
  name: string;
  description: string;
  location: string;
  state: string;
  city: string;
  category: string;
  status: 'monitoring' | 'documented' | 'needs_attention' | 'excellent';
  condition: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  lastVisited: string;
  images: number;
  videos: number;
  audioRecordings: number;
  visitorEngagement: number;
  myRole: 'primary_documenter' | 'contributor' | 'monitor';
  concerns: string[];
  coordinates?: { lat: number; lng: number };
}

interface SiteReport {
  id: string;
  siteId: string;
  type: 'condition' | 'damage' | 'visitor_impact' | 'maintenance_needed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  dateReported: string;
  status: 'open' | 'in_progress' | 'resolved';
  images: string[];
}

const HeritageSitesManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('my_sites');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddingSite, setIsAddingSite] = useState(false);
  const [isReportingConcern, setIsReportingConcern] = useState(false);
  const [selectedSite, setSelectedSite] = useState<string | null>(null);

  const [sites] = useState<HeritageSite[]>([
    {
      id: '1',
      name: 'Chhatrapati Shivaji Terminus',
      description: 'Victorian Gothic Revival architecture railway station, UNESCO World Heritage Site',
      location: 'Mumbai, Maharashtra',
      state: 'Maharashtra',
      city: 'Mumbai',
      category: 'railway_heritage',
      status: 'documented',
      condition: 'good',
      lastVisited: '2024-09-20',
      images: 45,
      videos: 3,
      audioRecordings: 2,
      visitorEngagement: 245,
      myRole: 'primary_documenter',
      concerns: [],
      coordinates: { lat: 18.9401, lng: 72.8352 }
    },
    {
      id: '2',
      name: 'Ajanta Caves',
      description: 'Rock-cut Buddhist cave monuments dating from 2nd century BCE',
      location: 'Aurangabad, Maharashtra',
      state: 'Maharashtra',
      city: 'Aurangabad',
      category: 'archaeological_site',
      status: 'monitoring',
      condition: 'fair',
      lastVisited: '2024-08-15',
      images: 78,
      videos: 5,
      audioRecordings: 8,
      visitorEngagement: 156,
      myRole: 'contributor',
      concerns: ['lighting_damage', 'visitor_impact'],
      coordinates: { lat: 20.5519, lng: 75.7033 }
    },
    {
      id: '3',
      name: 'Hampi Temple Complex',
      description: 'Ruins of the Vijayanagara Empire capital with numerous temples',
      location: 'Hampi, Karnataka',
      state: 'Karnataka',
      city: 'Hampi',
      category: 'temple',
      status: 'needs_attention',
      condition: 'poor',
      lastVisited: '2024-07-10',
      images: 23,
      videos: 1,
      audioRecordings: 0,
      visitorEngagement: 89,
      myRole: 'monitor',
      concerns: ['structural_damage', 'erosion', 'vandalism'],
      coordinates: { lat: 15.3350, lng: 76.4600 }
    }
  ]);

  const [reports] = useState<SiteReport[]>([
    {
      id: '1',
      siteId: '2',
      type: 'damage',
      severity: 'medium',
      description: 'Water seepage observed in Cave 26, affecting ancient paintings',
      dateReported: '2024-08-15',
      status: 'in_progress',
      images: ['/api/placeholder/300/200']
    },
    {
      id: '2',
      siteId: '3',
      type: 'condition',
      severity: 'high',
      description: 'Structural cracks in main temple foundation, immediate attention required',
      dateReported: '2024-07-10',
      status: 'open',
      images: ['/api/placeholder/300/200', '/api/placeholder/300/200']
    }
  ]);

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'documented': return 'bg-green-100 text-green-800';
      case 'monitoring': return 'bg-blue-100 text-blue-800';
      case 'needs_attention': return 'bg-red-100 text-red-800';
      case 'excellent': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'primary_documenter': return 'bg-purple-100 text-purple-800';
      case 'contributor': return 'bg-blue-100 text-blue-800';
      case 'monitor': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSites = sites.filter(site => {
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         site.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || site.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-orange-900">Heritage Sites Management</h2>
          <p className="text-orange-700">Monitor and document heritage sites under your care</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isReportingConcern} onOpenChange={setIsReportingConcern}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Report Concern
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="text-red-800">Report Site Concern</DialogTitle>
                <DialogDescription>
                  Report preservation concerns or damage to heritage sites
                </DialogDescription>
              </DialogHeader>
              {/* Report form would go here */}
              <p className="text-sm text-gray-600">Report form component would be implemented here</p>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddingSite} onOpenChange={setIsAddingSite}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Site
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Heritage Site</DialogTitle>
                <DialogDescription>
                  Document a new heritage site for monitoring and preservation
                </DialogDescription>
              </DialogHeader>
              {/* Add site form would go here */}
              <p className="text-sm text-gray-600">Add site form component would be implemented here</p>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search heritage sites..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="documented">Documented</SelectItem>
                  <SelectItem value="monitoring">Monitoring</SelectItem>
                  <SelectItem value="needs_attention">Needs Attention</SelectItem>
                  <SelectItem value="excellent">Excellent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm border border-orange-200">
          <TabsTrigger value="my_sites">My Sites ({sites.length})</TabsTrigger>
          <TabsTrigger value="reports">Reports ({reports.length})</TabsTrigger>
          <TabsTrigger value="map_view">Map View</TabsTrigger>
        </TabsList>

        {/* My Sites Tab */}
        <TabsContent value="my_sites" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSites.map((site) => (
              <Card key={site.id} className="border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg mb-2">{site.name}</CardTitle>
                      <p className="text-sm text-orange-600 flex items-center gap-1 mb-2">
                        <MapPin className="h-3 w-3" />
                        {site.location}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(site.status)}>
                        {site.status.replace('_', ' ')}
                      </Badge>
                      <Badge className={getRoleColor(site.myRole)}>
                        {site.myRole.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {site.description}
                  </p>

                  {/* Condition and Concerns */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Condition:</span>
                      <Badge className={getConditionColor(site.condition)}>
                        {site.condition}
                      </Badge>
                    </div>
                    {site.concerns.length > 0 && (
                      <div className="flex items-center gap-1 text-red-600">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="text-sm">{site.concerns.length} concerns</span>
                      </div>
                    )}
                  </div>

                  {/* Media and Engagement Stats */}
                  <div className="grid grid-cols-4 gap-4 mb-4 text-center">
                    <div>
                      <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                        <Image className="h-4 w-4" />
                        <span className="text-sm font-medium">{site.images}</span>
                      </div>
                      <p className="text-xs text-gray-500">Photos</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-purple-600 mb-1">
                        <Video className="h-4 w-4" />
                        <span className="text-sm font-medium">{site.videos}</span>
                      </div>
                      <p className="text-xs text-gray-500">Videos</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                        <Mic className="h-4 w-4" />
                        <span className="text-sm font-medium">{site.audioRecordings}</span>
                      </div>
                      <p className="text-xs text-gray-500">Audio</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-orange-600 mb-1">
                        <Eye className="h-4 w-4" />
                        <span className="text-sm font-medium">{site.visitorEngagement}</span>
                      </div>
                      <p className="text-xs text-gray-500">Views</p>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mb-4">
                    Last visited: {new Date(site.lastVisited).toLocaleDateString()}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Upload className="h-3 w-3 mr-1" />
                      Add Media
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Update
                    </Button>
                    {site.coordinates && (
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-4">
          <div className="space-y-4">
            {reports.map((report) => {
              const site = sites.find(s => s.id === report.siteId);
              return (
                <Card key={report.id} className="border-orange-200 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{site?.name}</CardTitle>
                        <p className="text-sm text-orange-600 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {site?.location}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getSeverityColor(report.severity)}>
                          {report.severity} severity
                        </Badge>
                        <Badge variant="outline">
                          {report.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="font-medium capitalize">{report.type.replace('_', ' ')}</span>
                      <span className="text-sm text-gray-500">
                        • Reported {new Date(report.dateReported).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{report.description}</p>
                    {report.images.length > 0 && (
                      <div className="flex gap-2 mb-4">
                        {report.images.map((image, index) => (
                          <div key={index} className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Camera className="h-6 w-6 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        Update Status
                      </Button>
                      <Button size="sm" variant="outline">
                        Add Follow-up
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Map View Tab */}
        <TabsContent value="map_view">
          <Card className="border-orange-200 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Heritage Sites Map
              </CardTitle>
              <CardDescription>Interactive map showing all your monitored heritage sites</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Interactive Map</h3>
                  <p className="text-gray-600">
                    Map integration would be implemented here using services like Google Maps or Mapbox
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HeritageSitesManagement;