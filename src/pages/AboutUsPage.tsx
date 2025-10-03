import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/layout';
import { 
  Heart, 
  Users, 
  Globe, 
  Target, 
  Sparkles, 
  BookOpen, 
  Camera, 
  Shield,
  Mail,
  Phone,
  MapPin,
  Award,
  Star,
  Zap
} from 'lucide-react';

const AboutUsPage = () => {
  const teamMembers = [
    {
      name: "Priya Sharma",
      role: "Founder & Heritage Curator",
      description: "Passionate about preserving India's cultural legacy with 15+ years in heritage conservation.",
      expertise: ["Cultural Heritage", "Site Documentation", "Community Engagement"]
    },
    {
      name: "Arjun Patel",
      role: "Lead Developer",
      description: "Technology enthusiast building digital solutions for heritage preservation.",
      expertise: ["Full-Stack Development", "Digital Preservation", "User Experience"]
    },
    {
      name: "Dr. Meera Gupta",
      role: "Cultural Advisor",
      description: "Historian and researcher specializing in Indian cultural traditions and practices.",
      expertise: ["Historical Research", "Cultural Analysis", "Academic Writing"]
    },
    {
      name: "Rahul Kumar",
      role: "Community Manager",
      description: "Connecting heritage enthusiasts and volunteers across India.",
      expertise: ["Community Building", "Content Strategy", "Volunteer Coordination"]
    }
  ];

  const achievements = [
    { number: "500+", label: "Heritage Sites Documented", icon: Camera },
    { number: "10,000+", label: "Community Members", icon: Users },
    { number: "25+", label: "States Covered", icon: Globe },
    { number: "1,000+", label: "Cultural Stories Shared", icon: BookOpen }
  ];

  const values = [
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Dedicated to preserving India's rich cultural heritage for future generations."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Building a passionate community of heritage enthusiasts and volunteers."
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Making cultural knowledge accessible to everyone, everywhere."
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Using modern technology to connect people with ancient wisdom."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <main className="container mx-auto px-4 py-8 mt-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">About Indians Tales</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Preserving, celebrating, and sharing India's incredible cultural heritage through 
            technology, community, and passionate storytelling.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Mission Statement */}
          <Card className="border-2 border-primary/20 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Target className="h-6 w-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                To create a digital bridge between India's ancient heritage and modern technology, 
                making cultural knowledge accessible, engaging, and preserved for future generations.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">Cultural Preservation</Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">Digital Innovation</Badge>
                <Badge variant="secondary" className="bg-green-100 text-green-800">Community Building</Badge>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">Education</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Our Story */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                Our Story
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Indians Tales was born from a simple observation: while India possesses one of the world's 
                richest cultural heritages, much of this knowledge remains scattered, inaccessible, or at 
                risk of being lost. Our founders, passionate about both technology and culture, envisioned 
                a platform that could bridge this gap.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Starting in 2024, we began as a small team of heritage enthusiasts, historians, and 
                technologists. Today, we've grown into a vibrant community of thousands of users - 
                from curious travelers to dedicated heritage volunteers - all united by a shared love 
                for India's cultural treasures.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our platform serves as both a comprehensive resource for heritage information and a 
                collaborative space where users can contribute their own knowledge, experiences, and 
                discoveries. Every story shared, every site documented, and every cultural practice 
                recorded helps preserve our collective heritage.
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Heart className="h-5 w-5 text-red-600" />
                Our Values
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <value.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Award className="h-5 w-5 text-yellow-600" />
                Our Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <achievement.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">
                      {achievement.number}
                    </div>
                    <p className="text-sm text-muted-foreground leading-tight">
                      {achievement.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* What We Offer */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                What We Offer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">For Heritage Explorers</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      Comprehensive heritage site information
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      Interactive maps and guides
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      Cultural festival calendars
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      Community reviews and experiences
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">For Heritage Volunteers</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      Content contribution tools
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      Heritage documentation features
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      Community collaboration platform
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      Recognition and badges system
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Section */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Meet Our Team
              </CardTitle>
              <p className="text-muted-foreground">
                Passionate individuals dedicated to preserving India's heritage
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teamMembers.map((member, index) => (
                  <div key={index} className="bg-muted/30 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{member.name}</h4>
                        <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                          {member.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {member.expertise.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Technology Stack */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                Built with Modern Technology
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our platform is built using cutting-edge technologies to ensure a fast, secure, 
                and engaging user experience while maintaining the highest standards of data protection.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-muted/20 rounded-lg">
                  <div className="font-semibold text-sm">React</div>
                  <div className="text-xs text-muted-foreground">Frontend</div>
                </div>
                <div className="text-center p-3 bg-muted/20 rounded-lg">
                  <div className="font-semibold text-sm">TypeScript</div>
                  <div className="text-xs text-muted-foreground">Type Safety</div>
                </div>
                <div className="text-center p-3 bg-muted/20 rounded-lg">
                  <div className="font-semibold text-sm">Supabase</div>
                  <div className="text-xs text-muted-foreground">Backend</div>
                </div>
                <div className="text-center p-3 bg-muted/20 rounded-lg">
                  <div className="font-semibold text-sm">Tailwind</div>
                  <div className="text-xs text-muted-foreground">Styling</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Join Us */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-2 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Join Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Whether you're a heritage enthusiast, cultural researcher, or someone passionate about 
                preserving India's legacy, there's a place for you in our community.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                  <Users className="h-4 w-4 mr-2" />
                  Join as Explorer
                </Button>
                <Button variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  Become a Volunteer
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Get in Touch
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Have questions, suggestions, or want to collaborate? We'd love to hear from you!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">hello@indianstales.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">+91 (XXX) XXX-XXXX</span>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span className="text-sm">Indians Tales<br />
                    [Your Address]<br />
                    [City, State, ZIP Code]<br />
                    India
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Follow us on social media for the latest updates and heritage stories!
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutUsPage;