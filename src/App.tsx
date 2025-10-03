import Navigation from "./components/Navigation"; // Import Navigation component
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import Index from "./pages/Index";
import States from "./pages/States";
import Festivals from "./pages/Festivals";
import Heritage from "./pages/Heritage";
import Gallery from "./pages/Gallery";
import Marketplace from "./pages/Marketplace";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import NotFound from "./pages/NotFound";
import ARVR from "./pages/ARVR";  // Import AR/VR page component
import VolunteerDashboard from "./pages/VolunteerDashboard"; // Import Volunteer Dashboard
import AboutMe from "./pages/AboutMe"; // Import About Me page
import SupabaseConnectionTest from "./components/SupabaseConnectionTest"; // Import test component
import Map from "./pages/Map"; // Import Map page
import GameHub from "./components/GameHub"; // Import Game Hub

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <WishlistProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navigation />  {/* Navigation shown on all pages */}
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/states" element={<States />} />
              <Route path="/festivals" element={<Festivals />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/ARVR" element={<ARVR />} />  {/* AR/VR route added here */}
              <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />  {/* Volunteer Dashboard route */}
              <Route path="/about-me" element={<AboutMe />} />  {/* About Me route */}
              <Route path="/map" element={<Map />} />  {/* Map route */}
              <Route path="/game" element={<GameHub />} />  {/* Game Hub route */}
              <Route path="/test" element={<SupabaseConnectionTest />} />  {/* Test route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
