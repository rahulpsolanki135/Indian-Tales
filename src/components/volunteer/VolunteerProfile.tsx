import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Settings, 
  Bell, 
  Download, 
  Camera, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar,
  Award,
  Star,
  BookOpen,
  Shield,
  Edit3,
  Save,
  X
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const VolunteerProfile = () => {
  const { userProfile, user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Profile form state
  const [profileData, setProfileData] = useState({
    full_name: userProfile?.full_name || '',
    email: user?.email || '',
    location: userProfile?.location || '',
    bio: userProfile?.bio || '',
    phone: '',
    specialization: '',
    experience_level: 'intermediate',
    interests: userProfile?.interests || [],
    languages: ['English', 'Hindi'],
  });

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    weeklyDigest: true,
    eventReminders: true,
    communityUpdates: true,
    marketingEmails: false,
    pushNotifications: true,
    darkMode: false,
    language: 'en',
    timezone: 'Asia/Kolkata',
  });

  // Mock certificates data
  const certificates = [
    {
      id: '1',
      name: 'Heritage Photography Fundamentals',
      issuedDate: '2024-08-15',
      validUntil: '2026-08-15',
      credentialId: 'HPF-2024-001',
      status: 'active'
    },
    {
      id: '2',
      name: 'Cultural Documentation Ethics',
      issuedDate: '2024-07-22',
      validUntil: '2026-07-22',
      credentialId: 'CDE-2024-045',
      status: 'active'
    },
    {
      id: '3',
      name: 'Archaeological Research Methods',
      issuedDate: '2024-06-10',
      validUntil: '2026-06-10',
      credentialId: 'ARM-2024-023',
      status: 'expired'
    }
  ];

  const expertiseAreas = [
    'Architecture', 'Archaeological Sites', 'Folk Arts', 'Traditional Crafts',
    'Religious Heritage', 'Monuments', 'Museums', 'Festivals', 'Oral History',
    'Photography', 'Documentation', 'Research', 'Translation', 'Guiding'
  ];

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
      
      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCertificate = (cert: any) => {
    // Simulate certificate download
    toast({
      title: "Certificate Downloaded",
      description: `${cert.name} certificate has been downloaded.`,
    });
  };

  const toggleInterest = (interest: string) => {
    setProfileData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Profile & Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your volunteer profile and account preferences
          </p>
        </div>
        <Badge variant="default" className="bg-gradient-to-r from-orange-500 to-amber-500">
          <Shield className="h-3 w-3 mr-1" />
          Heritage Guardian
        </Badge>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5" />
                  <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your personal details and expertise</CardDescription>
                  </div>
                </div>
                <Button
                  variant={isEditing ? "outline" : "default"}
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </>
                  ) : (
                    <>
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={profileData.full_name}
                    onChange={(e) => setProfileData(prev => ({ ...prev, full_name: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    disabled
                    className="bg-muted"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                      disabled={!isEditing}
                      className="pl-10"
                      placeholder="City, State"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing}
                      className="pl-10"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                  disabled={!isEditing}
                  rows={3}
                  placeholder="Tell us about your heritage preservation journey..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="specialization">Area of Specialization</Label>
                <Input
                  id="specialization"
                  value={profileData.specialization}
                  onChange={(e) => setProfileData(prev => ({ ...prev, specialization: e.target.value }))}
                  disabled={!isEditing}
                  placeholder="e.g., Architecture, Folk Arts, History"
                />
              </div>

              {isEditing && (
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveProfile} disabled={loading}>
                    <Save className="h-4 w-4 mr-2" />
                    {loading ? 'Saving...' : 'Save Changes'}
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Expertise & Interests
              </CardTitle>
              <CardDescription>
                Select your areas of expertise and interests to receive relevant opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Areas of Expertise</Label>
                  <div className="flex flex-wrap gap-2">
                    {expertiseAreas.map((area) => (
                      <Badge
                        key={area}
                        variant={profileData.interests.includes(area) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/10"
                        onClick={() => toggleInterest(area)}
                      >
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="space-y-2">
                    <Label>Experience Level</Label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={profileData.experience_level}
                      onChange={(e) => setProfileData(prev => ({ ...prev, experience_level: e.target.value }))}
                    >
                      <option value="beginner">Beginner (0-2 years)</option>
                      <option value="intermediate">Intermediate (2-5 years)</option>
                      <option value="expert">Expert (5+ years)</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Languages</Label>
                    <div className="flex flex-wrap gap-2">
                      {['English', 'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Gujarati'].map((lang) => (
                        <Badge
                          key={lang}
                          variant={profileData.languages.includes(lang) ? "default" : "outline"}
                          className="cursor-pointer hover:bg-primary/10"
                          onClick={() => {
                            setProfileData(prev => ({
                              ...prev,
                              languages: prev.languages.includes(lang)
                                ? prev.languages.filter(l => l !== lang)
                                : [...prev.languages, lang]
                            }));
                          }}
                        >
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Certificates & Credentials
              </CardTitle>
              <CardDescription>
                Download and manage your heritage conservation certificates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Issued: {new Date(cert.issuedDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ID: {cert.credentialId}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={cert.status === 'active' ? 'default' : 'secondary'}>
                        {cert.status}
                      </Badge>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDownloadCertificate(cert)}
                        disabled={cert.status === 'expired'}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Account Settings
              </CardTitle>
              <CardDescription>
                Manage your notifications and account preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notification Preferences
                </h4>
                
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                  { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Receive important updates via SMS' },
                  { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Weekly summary of activities' },
                  { key: 'eventReminders', label: 'Event Reminders', desc: 'Reminders for upcoming events' },
                  { key: 'communityUpdates', label: 'Community Updates', desc: 'Updates from the heritage community' },
                  { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Promotional content and offers' },
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between py-2">
                    <div>
                      <div className="font-medium">{setting.label}</div>
                      <div className="text-sm text-muted-foreground">{setting.desc}</div>
                    </div>
                    <Switch
                      checked={settings[setting.key as keyof typeof settings] as boolean}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, [setting.key]: checked }))
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="border-t pt-6">
                <h4 className="font-medium mb-4">General Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Language</Label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={settings.language}
                      onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                    >
                      <option value="en">English</option>
                      <option value="hi">हिन्दी</option>
                      <option value="bn">বাংলা</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Timezone</Label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={settings.timezone}
                      onChange={(e) => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <Button className="w-full md:w-auto">
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VolunteerProfile;