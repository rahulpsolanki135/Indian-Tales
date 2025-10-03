import Navigation from "./components/Navigation"; // Import Navigation component
import ProtectedRoute from "./components/ProtectedRoute"; // Import Protected Route component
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
import AboutMeSimple from "./pages/AboutMeSimple"; // Import simple test version
import TestDashboard from "./pages/TestDashboard"; // Import test dashboard
import PrivacyPolicy from "./pages/PrivacyPolicy"; // Import Privacy Policy page
import TermsOfService from "./pages/TermsOfService"; // Import Terms of Service page
import AboutUsPage from "./pages/AboutUsPage"; // Import About Us page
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
              <Route path="/marketplace" element={
                <ProtectedRoute>
                  <Marketplace />
                </ProtectedRoute>
              } />
              <Route path="/cart" element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              } />
              <Route path="/wishlist" element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              } />
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/ARVR" element={
                <ProtectedRoute>
                  <ARVR />
                </ProtectedRoute>
              } />  {/* AR/VR route protected */}
              <Route path="/volunteer-dashboard" element={
                <ProtectedRoute requireRole="volunteer">
                  <VolunteerDashboard />
                </ProtectedRoute>
              } />  {/* Volunteer Dashboard route */}
              <Route path="/about-me" element={
                <ProtectedRoute>
                  <AboutMe />
                </ProtectedRoute>
              } />  {/* About Me route */}
              <Route path="/map" element={<Map />} />  {/* Map route */}
              <Route path="/game" element={
                <ProtectedRoute>
                  <GameHub />
                </ProtectedRoute>
              } />  {/* Game Hub route protected */}
              <Route path="/test" element={<SupabaseConnectionTest />} />  {/* Test route */}
              <Route path="/test-dashboard" element={
                <ProtectedRoute>
                  <TestDashboard />
                </ProtectedRoute>
              } />  {/* Test Dashboard route */}
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />  {/* Privacy Policy route */}
              <Route path="/terms-of-service" element={<TermsOfService />} />  {/* Terms of Service route */}
              <Route path="/about-us" element={<AboutUsPage />} />  {/* About Us route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
