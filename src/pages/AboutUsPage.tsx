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
  Zap,
  Code,
  Database,
  Palette,
  Eye,
  FileText,
  Lock,
  Github,
  Calendar,
  Trophy,
  Rocket,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

const AboutUsPage = () => {
  const teamMembers = [
    {
      name: "Parth Athu",
      role: "Full Stack Developer",
      description: "Frontend & Backend architecture, integrations specialist. Leading the technical vision and ensuring seamless user experiences.",
      expertise: ["React", "Node.js", "System Architecture", "API Integration"],
      icon: Code,
      gradient: "from-blue-500 to-purple-600"
    },
    {
      name: "Kabir Juneja",
      role: "Full Stack Developer",
      description: "Database wizard and API architect. Handling authentication, deployment, and backend infrastructure.",
      expertise: ["Database Design", "API Development", "Authentication", "DevOps"],
      icon: Database,
      gradient: "from-green-500 to-teal-600"
    },
    {
      name: "Rahul Solanki",
      role: "UI/UX Designer",
      description: "Frontend styling maestro creating beautiful, accessible, and animated user interfaces.",
      expertise: ["UI/UX Design", "CSS/Tailwind", "Animations", "Accessibility"],
      icon: Palette,
      gradient: "from-pink-500 to-rose-600"
    },
    {
      name: "Sunny Regar",
      role: "AR/VR & Interactive Features",
      description: "Building immersive 3D heritage experiences, interactive maps, and engaging gallery features.",
      expertise: ["AR/VR Development", "3D Modeling", "Interactive Maps", "Multimedia"],
      icon: Eye,
      gradient: "from-orange-500 to-red-600"
    },
    {
      name: "Jiya Bhanushali",
      role: "Research & Presentation",
      description: "Cultural insights researcher and presentation specialist. Creating compelling documentation and content.",
      expertise: ["Cultural Research", "Content Writing", "Presentation Design", "Documentation"],
      icon: FileText,
      gradient: "from-indigo-500 to-blue-600"
    },
    {
      name: "Dhruv Vaghela",
      role: "Backend & Security",
      description: "Security expert managing Supabase, PostgreSQL, and implementing robust authentication & RLS policies.",
      expertise: ["Backend Security", "PostgreSQL", "Supabase", "Authentication"],
      icon: Lock,
      gradient: "from-purple-500 to-violet-600"
    }
  ];

  const journeySteps = [
    {
      phase: "Ideation",
      title: "Smart India Hackathon Registration",
      description: "Registered for SIH 2024 under Heritage & Culture theme",
      icon: Trophy,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100"
    },
    {
      phase: "Formation",
      title: "Team Techify Assembled",
      description: "Six passionate innovators came together with diverse skills",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      phase: "Planning",
      title: "Heritage Platform Vision",
      description: "Brainstormed and designed comprehensive cultural preservation platform",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      phase: "Development",
      title: "Technical Implementation",
      description: "Late nights coding, integrating modern tech with cultural heritage",
      icon: Code,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      phase: "Innovation",
      title: "AR/VR Integration",
      description: "Added immersive experiences and interactive features",
      icon: Eye,
      color: "text-pink-600",
      bgColor: "bg-pink-100"
    },
    {
      phase: "Launch",
      title: "Platform Ready",
      description: "Comprehensive heritage platform ready to preserve India's legacy",
      icon: Rocket,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const techStack = {
    frontend: [
      { name: "React 18", description: "Modern UI library", icon: "⚛️" },
      { name: "TypeScript 5", description: "Type-safe development", icon: "🔷" },
      { name: "Vite", description: "Fast build tool", icon: "⚡" },
      { name: "TailwindCSS", description: "Utility-first styling", icon: "🎨" },
      { name: "Radix UI", description: "Accessible components", icon: "🧩" },
      { name: "React Router", description: "Client-side routing", icon: "🗺️" },
      { name: "Lucide React", description: "Beautiful icons", icon: "✨" }
    ],
    backend: [
      { name: "Supabase", description: "Backend as a Service", icon: "🚀" },
      { name: "PostgreSQL", description: "Reliable database", icon: "🐘" }
    ],
    tools: [
      { name: "ESLint", description: "Code quality", icon: "✅" },
      { name: "Prettier", description: "Code formatting", icon: "💅" },
      { name: "GitHub", description: "Version control", icon: "🐙" }
    ]
  };

  const specialFeatures = [
    {
      icon: Eye,
      title: "AR/VR Heritage Explorer",
      description: "Immersive 3D experiences of historical sites and monuments",
      color: "text-purple-600"
    },
    {
      icon: MapPin,
      title: "Interactive Maps",
      description: "Dynamic heritage site mapping with detailed information",
      color: "text-blue-600"
    },
    {
      icon: Calendar,
      title: "Festival & Cultural Calendars",
      description: "Comprehensive calendar of Indian festivals and cultural events",
      color: "text-green-600"
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Available in English, Hindi, Tamil, Bengali, and more",
      color: "text-orange-600"
    },
    {
      icon: Award,
      title: "Heritage Products Marketplace",
      description: "Platform for authentic heritage products and crafts",
      color: "text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <main className="container mx-auto px-4 py-8 mt-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-purple-600 bg-clip-text text-transparent">
              About Us – Team Techify
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-6">
            We are <strong className="text-primary font-semibold">Team Techify</strong>, passionate innovators from the Smart India Hackathon, 
            working on the theme <strong className="text-primary font-semibold">Heritage & Culture</strong>. Our goal is to preserve and promote India's rich cultural legacy through technology 
            by building an immersive and accessible <strong className="text-primary font-semibold">Heritage & Culture Platform</strong>.
          </p>
        </div>

        {/* Team Photo Section */}
        <div className="max-w-2xl mx-auto mb-12">
  <Card className="border-2 border-primary/20 shadow-lg bg-gradient-to-br from-white/80 to-orange-50/60 backdrop-blur-sm overflow-hidden rounded-2xl">
    <CardContent className="p-0">
              <div className="relative">
                <img 
                  src="/assets/images/team-techify.jpg" 
                  alt="Team Techify - Smart India Hackathon 2024"
                  className="w-full h-64 md:h-80 object-cover"
                  onError={(e) => {
                    // First try the placeholder SVG, then fallback to inline SVG
                    if (e.currentTarget.src.includes('team-techify.jpg')) {
                      e.currentTarget.src = "/assets/images/team-techify-placeholder.svg";
                    } else if (e.currentTarget.src.includes('placeholder.svg')) {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b35;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23f7931e;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23grad1)'/%3E%3Ccircle cx='400' cy='150' r='60' fill='rgba(255,255,255,0.2)'/%3E%3Crect x='340' y='120' width='120' height='60' rx='30' fill='rgba(255,255,255,0.2)'/%3E%3Ctext x='400' y='250' text-anchor='middle' dy='0.3em' fill='white' font-family='Arial, sans-serif' font-size='28' font-weight='bold'%3ETeam Techify%3C/text%3E%3Ctext x='400' y='290' text-anchor='middle' dy='0.3em' fill='rgba(255,255,255,0.8)' font-family='Arial, sans-serif' font-size='16'%3ESmart India Hackathon 2024%3C/text%3E%3Ctext x='400' y='350' text-anchor='middle' dy='0.3em' fill='rgba(255,255,255,0.6)' font-family='Arial, sans-serif' font-size='12'%3EAdd your team photo to replace this placeholder%3C/text%3E%3C/svg%3E";
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">Team Techify</h3>
                  <p className="text-sm opacity-90">Smart India Hackathon 2024 - Heritage & Culture</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Team Section */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Users className="h-6 w-6 text-green-600" />
                👨‍💻 Meet Our Team
              </CardTitle>
              <p className="text-muted-foreground">
                Six passionate innovators united by technology and heritage preservation
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 bg-gradient-to-br from-white to-gray-50/50">
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300`}>
                          <member.icon className="h-8 w-8" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                            {member.name}
                          </h4>
                          <p className="text-sm font-semibold text-primary mb-2">{member.role}</p>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {member.description}
                        </p>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {member.expertise.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs hover:bg-primary/10 transition-colors">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Our Journey */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <BookOpen className="h-6 w-6 text-blue-600" />
                🌱 Our Journey
              </CardTitle>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                This hackathon journey has been a <strong>blend of fun, learning, and teamwork</strong>. From brainstorming ideas to coding late nights, 
                exploring heritage through tech, and overcoming challenges, we've learned how technology can revive traditions in the digital age.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {journeySteps.map((step, index) => (
                  <div key={index} className="relative">
                    <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-primary/50">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-3">
                          <div className={`w-12 h-12 rounded-full ${step.bgColor} flex items-center justify-center flex-shrink-0`}>
                            <step.icon className={`h-6 w-6 ${step.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                              {step.phase}
                            </div>
                            <h4 className="font-bold text-foreground mb-2 text-sm">
                              {step.title}
                            </h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    {index < journeySteps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                        <ChevronRight className="h-6 w-6 text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                  Every member brought their unique skills to the table, and together, we are building not just a website, 
                  but a <strong className="text-primary">cultural bridge for generations</strong>. Our teamwork has been the foundation 
                  of turning our heritage preservation vision into reality.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Technology Stack */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Zap className="h-6 w-6 text-blue-600" />
                ⚙️ Technology Stack
              </CardTitle>
              <p className="text-muted-foreground">
                Here's what powers our heritage platform with modern, cutting-edge technology
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Frontend Technologies */}
              <div>
                <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  🎯 <span>Frontend</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {techStack.frontend.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors">
                      <span className="text-2xl">{tech.icon}</span>
                      <div>
                        <div className="font-semibold text-sm">{tech.name}</div>
                        <div className="text-xs text-muted-foreground">{tech.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Backend & Database */}
              <div>
                <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  🔧 <span>Backend & Database</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {techStack.backend.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors">
                      <span className="text-2xl">{tech.icon}</span>
                      <div>
                        <div className="font-semibold text-sm">{tech.name}</div>
                        <div className="text-xs text-muted-foreground">{tech.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Development Tools */}
              <div>
                <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  🛠 <span>Development Tools</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {techStack.tools.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors">
                      <span className="text-2xl">{tech.icon}</span>
                      <div>
                        <div className="font-semibold text-sm">{tech.name}</div>
                        <div className="text-xs text-muted-foreground">{tech.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Special Features */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-2 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Sparkles className="h-6 w-6 text-purple-600" />
                🌟 Special Features
              </CardTitle>
              <p className="text-muted-foreground">
                Innovative features that make heritage exploration immersive and engaging
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {specialFeatures.map((feature, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300 border hover:border-primary/30">
                    <CardContent className="p-6 text-center">
                      <div className="flex flex-col items-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white to-gray-50 border-2 border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <feature.icon className={`h-8 w-8 ${feature.color}`} />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>



          {/* Hackathon Pride */}
          <Card className="shadow-lg bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-2 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Trophy className="h-6 w-6 text-yellow-600" />
                Smart India Hackathon 2025
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                We are proud participants of <strong className="text-primary">Smart India Hackathon 2025</strong>, representing the 
                <strong className="text-primary"> Heritage & Culture</strong> theme. Our mission goes beyond winning – we aim to create 
                a lasting impact on how India preserves and shares its rich cultural legacy with the world.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">Heritage Preservation</Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">Technology Innovation</Badge>
                <Badge variant="secondary" className="bg-green-100 text-green-800">Cultural Bridge</Badge>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">Future Generations</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Connect with Team Techify */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Connect with Team Techify
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Interested in our heritage preservation work? Want to collaborate on cultural technology projects? 
                Follow our journey and connect with us!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                  <Github className="h-4 w-4 mr-2" />
                  View Our Code
                </Button>
                <Button variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Follow Our Journey
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                🎯 <strong>Our Goal:</strong> Building bridges between ancient heritage and modern technology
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