import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, MapPin, Calendar, Camera, ShoppingBag, BookOpen, Mail, User, LogOut, ScanEye, Shield, ChevronDown, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, userRole, signOut } = useAuth();
  const navigate = useNavigate();

  // Main navigation items
  const mainNavItems = [
    { name: "Home", path: "/", icon: null },
    { name: "States & UT", path: "/states", icon: MapPin },
    { name: "Festivals", path: "/festivals", icon: Calendar },
    { name: "Heritage Sites", path: "/heritage", icon: Camera },
    { name: "AR/VR", path: "/ARVR", icon: ScanEye },
  ];

  // Items that go in the "Others" dropdown
  const othersItems = [
    { name: "Gallery", path: "/gallery", icon: Camera },
    { name: "Marketplace", path: "/marketplace", icon: ShoppingBag },
    { name: "Blog", path: "/blog", icon: BookOpen },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shadow-md group-hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <img
                src="/logo.png"
                alt="Logo"
                className="object-cover w-10 h-10"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground leading-none">INDIAN TALES</span>
              <span className="text-xs text-muted-foreground leading-none">Heritage & Culture</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Main navigation items */}
            {mainNavItems.map((item) => (
              <Link key={item.name} to={item.path}>
                <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors">
                  {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                  {item.name}
                </Button>
              </Link>
            ))}
            
            {/* Others dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors group">
                  <MoreHorizontal className="w-4 h-4 mr-2" />
                  Others
                  <ChevronDown className="w-3 h-3 ml-1 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-background/95 backdrop-blur-md border border-border shadow-lg">
                {othersItems.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link to={item.path} className="flex items-center w-full hover:bg-primary/10 hover:text-primary transition-colors">
                      {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {/* Desktop Auth Section */}
            <div className="flex items-center gap-2 ml-4">
              {user ? (
                <>
                  {userRole === 'volunteer' && (
                    <Button variant="outline" size="sm" onClick={() => navigate('/volunteer-dashboard')}>
                      <Shield className="h-4 w-4 mr-2" />
                      Dashboard
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => navigate('/about-me')}>
                    <User className="h-4 w-4 mr-2" />
                    About Me
                  </Button>
                  <div className="flex items-center gap-2 text-sm px-3">
                    <span className="text-muted-foreground">
                      {userRole === 'volunteer' ? 'Heritage Guardian' : 'Heritage Explorer'}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" onClick={signOut}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <Button variant="default" size="sm" onClick={() => navigate('/auth')}>
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}
            </div>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="Toggle navigation menu"
          >
            <div className="relative w-6 h-6">
              {isOpen ? (
                <X className="w-6 h-6 transform rotate-0 transition-transform duration-200" />
              ) : (
                <Menu className="w-6 h-6 transform rotate-0 transition-transform duration-200" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Menu with Slide Animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 border-t border-border bg-background/95 backdrop-blur-md">
            <div className="flex flex-col space-y-1">
              {/* Main navigation items */}
              {mainNavItems.map((item, index) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setIsOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="animate-slide-in"
                >
                  <Button variant="ghost" className="w-full justify-start hover:bg-primary/10 hover:text-primary transition-all duration-200 py-3">
                    {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                    <span className="text-sm font-medium">{item.name}</span>
                  </Button>
                </Link>
              ))}
              
              {/* Others section header */}
              <div className="px-4 py-2 mt-2">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                  Others
                </div>
              </div>
              
              {/* Others items */}
              {othersItems.map((item, index) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setIsOpen(false)}
                  style={{ animationDelay: `${(mainNavItems.length + index) * 50}ms` }}
                  className="animate-slide-in"
                >
                  <Button variant="ghost" className="w-full justify-start hover:bg-primary/10 hover:text-primary transition-all duration-200 py-3 ml-4">
                    {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                    <span className="text-sm font-medium">{item.name}</span>
                  </Button>
                </Link>
              ))}
              {/* Mobile Auth Section */}
              <div className="pt-4 mt-4 border-t border-border/50">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 text-sm mb-3 px-4 py-2 bg-muted/50 rounded-lg mx-2">
                      <User className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground font-medium">
                        {userRole === 'volunteer' ? 'Heritage Guardian' : 'Heritage Explorer'}
                      </span>
                    </div>
                    <div className="px-2 space-y-2">
                      {userRole === 'volunteer' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => { navigate('/volunteer-dashboard'); setIsOpen(false); }} 
                          className="w-full py-3 border-primary/20 hover:bg-primary/10 hover:text-primary"
                        >
                          <Shield className="h-4 w-4 mr-2" />
                          Volunteer Dashboard
                        </Button>
                      )}
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => { navigate('/about-me'); setIsOpen(false); }} 
                        className="w-full py-3 border-primary/20 hover:bg-primary/10 hover:text-primary"
                      >
                        <User className="h-4 w-4 mr-2" />
                        About Me
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => { signOut(); setIsOpen(false); }} 
                        className="w-full py-3 border-destructive/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="px-2">
                    <Button 
                      variant="default" 
                      size="sm" 
                      onClick={() => { navigate('/auth'); setIsOpen(false); }} 
                      className="w-full py-3 bg-primary hover:bg-primary/90"
                    >
                      <User className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
