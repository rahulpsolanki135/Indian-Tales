import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  
  const quickLinks = [
    { name: t('nav.home'), path: "/" },
    { name: t('nav.states'), path: "/states" },
    { name: t('nav.festivals'), path: "/festivals" },
    { name: t('nav.heritage'), path: "/heritage" },
    { name: t('nav.gallery'), path: "/gallery" },
    { name: t('nav.blog'), path: "/blog" }
  ];

  const resources = [
    { name: t('pages.aboutUs'), path: "/about-us" },
    { name: t('nav.contact'), path: "/contact" },
    { name: t('pages.privacyPolicy'), path: "/privacy-policy" },
    { name: t('pages.termsOfService'), path: "/terms-of-service" },
    { name: t('nav.marketplace'), path: "/marketplace" }
  ];

  return (
    <footer className="bg-gradient-to-br from-foreground to-foreground/95 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
               <img
      src="/assets/logos/white-logo.png"
      alt="Logo"
      className="object-cover w-10 h-10"
    />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">Indian Tales</span>
                <span className="text-xs text-white/70 leading-none">Cultural Heritage</span>
              </div>
            </div>
            <p className="text-white/70 mb-4 text-sm">
              Celebrating India's rich cultural heritage, connecting artisans with the world, and preserving traditions for future generations.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/70 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/70 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Stay Connected</h3>
            <p className="text-white/70 text-sm mb-4">
              Get the latest updates on heritage sites, festivals, and cultural events.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Button className="hero-gradient text-white">
                Subscribe
              </Button>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Mail className="w-4 h-4" />
                <span>info@Indiantales.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Phone className="w-4 h-4" />
                <span>+91 1800-123-4567</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <p>© 2025 Indian Tales. All rights reserved.</p>
              <div className="flex items-center gap-3">
                <Link to="/privacy-policy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link to="/terms-of-service" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <span>•</span>
                <Link to="/about-us" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </div>
            </div>
            <p>Developed by <span className="text-primary font-semibold">Techify</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
