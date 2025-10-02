import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ShoppingBag, Heart, Star, Users, Award, Palette, Sparkles, Bell } from "lucide-react";

const Marketplace = () => {
  const productCategories = [
    {
      id: 1,
      name: "Handwoven Textiles",
      description: "Exquisite silk sarees, cotton fabrics, and traditional weaves from master artisans",
      icon: "🧵",
      price: "₹2,500 - ₹15,000",
      artisans: "25+ Artisans",
      rating: 4.8
    },
    {
      id: 2,
      name: "Clay & Pottery",
      description: "Authentic terracotta, blue pottery, and decorative ceramics handcrafted with love",
      icon: "🏺",
      price: "₹500 - ₹5,000",
      artisans: "18+ Artisans",
      rating: 4.9
    },
    {
      id: 3,
      name: "Wooden Handicrafts",
      description: "Intricate carvings, furniture, and decorative items from traditional woodworkers",
      icon: "🪵",
      price: "₹1,200 - ₹25,000",
      artisans: "32+ Artisans",
      rating: 4.7
    },
    {
      id: 4,
      name: "Metal Crafts",
      description: "Brass sculptures, copper utensils, and silver jewelry from skilled metalworkers",
      icon: "⚱️",
      price: "₹800 - ₹12,000",
      artisans: "15+ Artisans",
      rating: 4.6
    },
    {
      id: 5,
      name: "Stone Carvings",
      description: "Marble inlay work, sandstone sculptures, and architectural elements",
      icon: "🗿",
      price: "₹3,000 - ₹50,000",
      artisans: "12+ Artisans",
      rating: 4.9
    },
    {
      id: 6,
      name: "Traditional Paintings",
      description: "Madhubani, Warli, and miniature paintings preserving ancient art forms",
      icon: "🎨",
      price: "₹1,500 - ₹20,000",
      artisans: "22+ Artisans",
      rating: 4.8
    }
  ];

  const stats = [
    { icon: Users, label: "Active Artisans", value: "500+" },
    { icon: ShoppingBag, label: "Products", value: "2,000+" },
    { icon: Heart, label: "Happy Customers", value: "10,000+" },
    { icon: Award, label: "States Covered", value: "28" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
      <Navigation />
      
      {/* Hero Section */}
      <main className="pt-24 flex-grow">
        <div className="container mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-orange-100 text-orange-700 px-6 py-3 rounded-full mb-6">
              <ShoppingBag className="w-6 h-6" />
              <span className="font-semibold text-lg">Swadeshi Artisan Marketplace</span>
              <Sparkles className="w-5 h-5" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Celebrate Indian Craftsmanship
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
              Discover authentic handcrafted treasures from India's most skilled artisans. 
              Every purchase supports traditional craft communities and preserves centuries-old techniques.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-orange-600 font-semibold">✨ Launching Soon</span>
              </div>
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-green-600 font-semibold">🌱 Direct from Artisans</span>
              </div>
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-blue-600 font-semibold">🏆 Authentic & Certified</span>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <stat.icon className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Product Categories */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
              Artisan Categories
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Explore our diverse collection of traditional crafts, each representing generations of artistic heritage
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productCategories.map((category) => (
                <div key={category.id} className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                  <div className="h-48 bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold text-gray-700">{category.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{category.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Price Range:</span>
                        <span className="font-semibold text-orange-600">{category.price}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Available:</span>
                        <span className="font-semibold text-green-600">{category.artisans}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-12 text-center text-white mb-16">
            <Palette className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl font-bold mb-4">Be the First to Shop</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of heritage enthusiasts waiting for our marketplace launch. 
              Get exclusive early access and special discounts on authentic Indian crafts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-full text-gray-900 text-center font-medium focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <button
                type="button"
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap"
                onClick={() => alert("Thank you! We'll notify you when we launch!")}
              >
                <Bell className="w-5 h-5" />
                Notify Me
              </button>
            </div>
            
            <div className="text-sm opacity-75 mt-4">
              🎁 Early subscribers get 20% off their first purchase
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
