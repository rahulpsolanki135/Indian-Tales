import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, MapPin, Calendar, Camera, ShoppingBag, BookOpen, Mail, User, LogOut, ScanEye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, userRole, signOut } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", path: "/", icon: null },
    { name: "States & UT", path: "/states", icon: MapPin },
    { name: "Festivals", path: "/festivals", icon: Calendar },
    { name: "Heritage Sites", path: "/heritage", icon: Camera },
    { name: "Gallery", path: "/gallery", icon: Camera },
    { name: "Marketplace", path: "/marketplace", icon: ShoppingBag },
    { name: "Blog", path: "/blog", icon: BookOpen },
    { name: "AR/VR", path: "/ARVR", icon: ScanEye },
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
            {navItems.map((item) => (
              <Link key={item.name} to={item.path}>
                <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors">
                  {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                  {item.name}
                </Button>
              </Link>
            ))}
            {/* Desktop Auth Section */}
            <div className="flex items-center gap-2 ml-4">
              {user ? (
                <>
                  <div className="flex items-center gap-2 text-sm px-3">
                    <User className="h-4 w-4" />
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link key={item.name} to={item.path} onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start hover:bg-primary/10 hover:text-primary">
                    {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                    {item.name}
                  </Button>
                </Link>
              ))}
              {/* Mobile Auth Section */}
              <div className="pt-4 mt-4 border-t">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 text-sm mb-3 px-2">
                      <User className="h-4 w-4" />
                      <span className="text-muted-foreground">
                        {userRole === 'volunteer' ? 'Heritage Guardian' : 'Heritage Explorer'}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => { signOut(); setIsOpen(false); }} className="w-full">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button variant="default" size="sm" onClick={() => { navigate('/auth'); setIsOpen(false); }} className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    Login
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
