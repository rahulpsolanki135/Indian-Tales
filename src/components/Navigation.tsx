import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, MapPin, Calendar, Camera, ShoppingBag, BookOpen, Mail, User, LogOut, ScanEye, Shield, ChevronDown, MoreHorizontal, Gamepad2, ShoppingCart, Heart, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '@/i18n';
import VolunteerApplicationDialog from "@/components/volunteer/VolunteerApplicationDialog";
import { VolunteerService } from "@/services/volunteerService";
import { useToast } from "@/hooks/use-toast";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showVolunteerDialog, setShowVolunteerDialog] = useState(false);
  const [canApplyForVolunteer, setCanApplyForVolunteer] = useState(false);
  const { user, userRole, signOut, refreshUserData } = useAuth();
  const { itemCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { toast } = useToast();

  // Check if user can apply for volunteer status
  useEffect(() => {
    const checkVolunteerEligibility = async () => {
      if (user && userRole !== 'volunteer') {
        try {
          const { canApply } = await VolunteerService.canUserApply(user.id);
          setCanApplyForVolunteer(canApply);
        } catch (error) {
          console.error('Error checking volunteer eligibility:', error);
        }
      } else {
        setCanApplyForVolunteer(false);
      }
    };

    checkVolunteerEligibility();
  }, [user, userRole]);

  const handleVolunteerApplication = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to apply for volunteer status.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }
    setShowVolunteerDialog(true);
  };

  // Main navigation items
  const mainNavItems = [
    { key: 'home', path: '/', icon: null },
    { key: 'states', path: '/states', icon: MapPin },
    { key: 'festivals', path: '/festivals', icon: Calendar },
    { key: 'arvr', path: '/ARVR', icon: ScanEye, requireAuth: true },
    { key: 'game', path: '/game', icon: Gamepad2, requireAuth: true }, // Game Hub navigation
  ];

  // Items that go in the "Others" dropdown
  const othersItems = [
    { key: 'heritage', path: '/heritage', icon: Camera },
    { key: 'gallery', path: '/gallery', icon: Camera },
    { key: 'marketplace', path: '/marketplace', icon: ShoppingBag, requireAuth: true },
    { key: 'cart', path: '/cart', icon: ShoppingCart, badge: itemCount, requireAuth: true },
    { key: 'wishlist', path: '/wishlist', icon: Heart, badge: wishlistCount, requireAuth: true },
    { key: 'blog', path: '/blog', icon: BookOpen },
    { key: 'map', path: '/map', icon: MapPin },
    { key: 'about', path: '/about-me', icon: User, requireAuth: true },
    { key: 'volunteer_dashboard', path: '/volunteer-dashboard', icon: Shield, requireAuth: true, requireRole: 'volunteer' },
    { key: 'contact', path: '/contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shadow-md group-hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <img
                src="/assets/logos/logo.png"
                alt="Logo"
                className="object-cover w-10 h-10"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground leading-none">INDIAN TALES</span>
              <span className="text-xs text-muted-foreground leading-none ">   Cultural Heritage</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Main navigation items */}
            {mainNavItems.map((item) => {
              const handleClick = (e: React.MouseEvent) => {
                if (item.requireAuth && !user) {
                  e.preventDefault();
                  navigate('/auth');
                }
              };
              
              return (
                <Link key={item.key} to={item.path} onClick={handleClick}>
                  <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors">
                    {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                    {item.key === 'game' ? 'Game' : t(`nav.${item.key}`)}
                  </Button>
                </Link>
              );
            })}
            
            {/* Others dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors group">
                  <MoreHorizontal className="w-4 h-4 mr-2" />
                  {t('nav.others')}
                  <ChevronDown className="w-3 h-3 ml-1 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-background/95 backdrop-blur-md border border-border shadow-lg">
                {othersItems.map((item) => {
                  // Skip volunteer dashboard if user is not a volunteer
                  if (item.requireRole === 'volunteer' && userRole !== 'volunteer') return null;
                  
                  const handleClick = (e: React.MouseEvent) => {
                    if (item.requireAuth && !user) {
                      e.preventDefault();
                      navigate('/auth');
                    }
                  };
                  
                  return (
                    <DropdownMenuItem key={item.key} asChild>
                      <Link to={item.path} onClick={handleClick} className="flex items-center justify-between w-full hover:bg-primary/10 hover:text-primary transition-colors">
                        <div className="flex items-center">
                          {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                          {item.key === 'volunteer_dashboard' ? t('nav.dashboard') : 
                           item.key === 'cart' ? 'Cart' :
                           item.key === 'wishlist' ? 'Wishlist' :
                           t(`nav.${item.key}`)}
                        </div>
                        {item.badge && item.badge > 0 && user && (
                          <Badge className={`h-5 w-5 p-0 text-xs ${
                            item.key === 'wishlist' ? 'bg-rose-500 hover:bg-rose-500' : 'bg-orange-500 hover:bg-orange-500'
                          }`}>
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Enhanced Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="ml-2 flex items-center gap-2 hover:bg-primary/10 hover:text-primary transition-all duration-200 px-3 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M4 5h7"></path>
                        <path d="M9 3v2c0 4.418 -2.239 8 -5 8"></path>
                        <path d="M5 9c0 2.144 2.952 3.908 6.7 4"></path>
                        <path d="M12 20l4 -9l4 9"></path>
                        <path d="M19.1 18h-6.2"></path>
                      </svg>
                    </div>
                    <span className="text-sm font-medium">
                      {supportedLanguages.find(lang => lang.code === i18n.language)?.native || i18n.language.toUpperCase()}
                    </span>
                  </div>
                  <ChevronDown className="w-3 h-3 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-background/95 backdrop-blur-md border border-border shadow-xl rounded-lg p-2">
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide border-b border-border/50 mb-1">
                  Choose Language
                </div>
                <div className="grid grid-cols-1 gap-1 max-h-64 overflow-y-auto">
                  {supportedLanguages.map((lang) => {
                    const isActive = i18n.language === lang.code;
                    return (
                      <DropdownMenuItem
                        key={lang.code}
                        className={`flex items-center justify-between cursor-pointer px-3 py-2.5 rounded-md transition-all duration-200 hover:bg-primary/10 hover:text-primary ${
                          isActive ? 'bg-primary/5 text-primary border border-primary/20' : ''
                        }`}
                        onClick={() => i18n.changeLanguage(lang.code)}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
                          <div className="flex flex-col">
                            <span className="font-medium text-sm">{lang.native}</span>
                            <span className="text-xs text-muted-foreground">{lang.label}</span>
                          </div>
                        </div>
                        {isActive && (
                          <div className="flex items-center">
                            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                              <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </DropdownMenuItem>
                    );
                  })}
                </div>
                <div className="px-2 py-1.5 mt-1 pt-2 border-t border-border/50">
                  <div className="text-xs text-muted-foreground text-center">
                    🇮🇳 Indian Heritage • {supportedLanguages.length} Languages
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Desktop Auth Section */}
            <div className="flex items-center gap-2 ml-2">
              {user ? (
                <>
                  <div className="flex items-center gap-2 text-sm px-3">
                    <span className="text-muted-foreground">
                      {userRole === 'volunteer' ? t('roles.guardian') : t('roles.explorer')}
                    </span>
                  </div>
                  
                  {/* Volunteer Application Button */}
                  {canApplyForVolunteer && userRole !== 'volunteer' && (
                    <Button 
                      variant="default" 
                      size="sm" 
                      onClick={handleVolunteerApplication}
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Become Volunteer
                    </Button>
                  )}
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                        <ChevronDown className="h-3 w-3 ml-1" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      {!canApplyForVolunteer && userRole !== 'volunteer' && (
                        <>
                          <DropdownMenuItem onClick={handleVolunteerApplication}>
                            <UserPlus className="h-4 w-4 mr-2" />
                            Become Volunteer
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      <DropdownMenuItem onClick={signOut}>
                        <LogOut className="h-4 w-4 mr-2" />
                        {t('nav.logout')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Button variant="default" size="sm" onClick={() => navigate('/auth')}>
                  <User className="h-4 w-4 mr-2" />
                  {t('nav.login')}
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
              {mainNavItems.map((item, index) => {
                const handleClick = (e: React.MouseEvent) => {
                  if (item.requireAuth && !user) {
                    e.preventDefault();
                    navigate('/auth');
                  }
                  setIsOpen(false);
                };
                
                return (
                  <Link 
                    key={item.key} 
                    to={item.path} 
                    onClick={handleClick}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="animate-slide-in"
                  >
                    <Button variant="ghost" className="w-full justify-start hover:bg-primary/10 hover:text-primary transition-all duration-200 py-3">
                      {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                      <span className="text-sm font-medium">{item.key === 'game' ? 'Game' : t(`nav.${item.key}`)}</span>
                    </Button>
                  </Link>
                );
              })}
              
              {/* Others section header */}
              <div className="px-4 py-2 mt-2">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                  {t('nav.others')}
                </div>
              </div>
              
              {/* Others items */}
              {othersItems.map((item, index) => {
                // Skip volunteer dashboard if user is not a volunteer
                if (item.requireRole === 'volunteer' && userRole !== 'volunteer') return null;
                
                const handleClick = (e: React.MouseEvent) => {
                  if (item.requireAuth && !user) {
                    e.preventDefault();
                    navigate('/auth');
                  }
                  setIsOpen(false);
                };
                
                return (
                  <Link 
                    key={item.key} 
                    to={item.path} 
                    onClick={handleClick}
                    style={{ animationDelay: `${(mainNavItems.length + index) * 50}ms` }}
                    className="animate-slide-in"
                  >
                    <Button variant="ghost" className="w-full justify-between hover:bg-primary/10 hover:text-primary transition-all duration-200 py-3 ml-4">
                      <div className="flex items-center">
                        {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                        <span className="text-sm font-medium">
                          {item.key === 'volunteer_dashboard' ? t('nav.dashboard') : 
                           item.key === 'cart' ? 'Cart' :
                           item.key === 'wishlist' ? 'Wishlist' :
                           t(`nav.${item.key}`)}
                        </span>
                      </div>
                      {item.badge && item.badge > 0 && user && (
                        <Badge className={`h-5 w-5 p-0 text-xs ${
                          item.key === 'wishlist' ? 'bg-rose-500 hover:bg-rose-500' : 'bg-orange-500 hover:bg-orange-500'
                        }`}>
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  </Link>
                );
              })}
              
              {/* Mobile Language Switcher */}
              <div className="pt-4 mt-4 border-t border-border/50">
                <div className="px-4 py-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M4 5h7"></path>
                        <path d="M9 3v2c0 4.418 -2.239 8 -5 8"></path>
                        <path d="M5 9c0 2.144 2.952 3.908 6.7 4"></path>
                        <path d="M12 20l4 -9l4 9"></path>
                        <path d="M19.1 18h-6.2"></path>
                      </svg>
                    </div>
                    Language / भाषा
                  </div>
                  <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                    {supportedLanguages.slice(0, 8).map((lang) => {
                      const isActive = i18n.language === lang.code;
                      return (
                        <button
                          key={lang.code}
                          onClick={() => i18n.changeLanguage(lang.code)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-md text-left transition-all duration-200 ${
                            isActive 
                              ? 'bg-primary/10 text-primary border border-primary/20' 
                              : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
                          <div>
                            <div className="text-xs font-medium">{lang.native}</div>
                            <div className="text-xs opacity-60">{lang.code.toUpperCase()}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {supportedLanguages.length > 8 && (
                    <div className="text-xs text-muted-foreground text-center mt-2 py-1">
                      +{supportedLanguages.length - 8} more languages available
                    </div>
                  )}
                </div>
              </div>
              
              {/* Mobile Auth Section */}
              <div className="pt-4 mt-4 border-t border-border/50">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 text-sm mb-3 px-4 py-2 bg-muted/50 rounded-lg mx-2">
                      <User className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground font-medium">
                        {userRole === 'volunteer' ? t('roles.guardian') : t('roles.explorer')}
                      </span>
                    </div>
                    <div className="px-2 space-y-2">
                      {/* Mobile Volunteer Application Button */}
                      {canApplyForVolunteer && userRole !== 'volunteer' && (
                        <Button 
                          variant="default" 
                          size="sm" 
                          onClick={() => { handleVolunteerApplication(); setIsOpen(false); }} 
                          className="w-full py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Become Heritage Guardian
                        </Button>
                      )}
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => { signOut(); setIsOpen(false); }} 
                        className="w-full py-3 border-destructive/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {t('nav.logout')}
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
                      {t('nav.login')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Volunteer Application Dialog */}
      <VolunteerApplicationDialog
        open={showVolunteerDialog}
        onOpenChange={(open) => {
          setShowVolunteerDialog(open);
          // Refresh volunteer eligibility and user data after closing dialog
          if (!open && user) {
            setTimeout(() => {
              refreshUserData?.(); // Refresh user role from database
              VolunteerService.canUserApply(user.id).then(({ canApply }) => {
                setCanApplyForVolunteer(canApply);
              });
            }, 500); // Small delay to ensure state updates
          }
        }}
      />
    </nav>
  );
};

export default Navigation;
