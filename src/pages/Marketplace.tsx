import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  ShoppingBag,
  Heart,
  Star,
  Users,
  Award,
  Palette,
  Sparkles,
  Bell,
  Filter,
  Search,
  BookmarkPlus,
  Clock,
  IndianRupee,
  MapPin,
  Layers,
  CheckCircle,
  Send,
  ShoppingCart,
  Plus,
  Minus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

interface ProductCategory {
  id: number;
  name: string;
  description: string;
  icon: string;
  price: string;
  artisans: string;
  rating: number;
}

type PriceFilterId = "all" | "under2000" | "2000to5000" | "5000to15000" | "15000plus";

interface PriceFilter {
  id: PriceFilterId;
  label: string;
  min?: number;
  max?: number;
  blurb: string;
}

interface MarketplaceProduct {
  id: string;
  name: string;
  categoryId: number;
  categoryName: string;
  state: string;
  artisan: string;
  price: number;
  priceLabel: string;
  rating: number;
  description: string;
  tags: string[];
  leadTime: string;
  sustainable: boolean;
  isLimited: boolean;
  image: string;
}

interface CustomRequest {
  name: string;
  email: string;
  interest: string;
  budget: string;
  message: string;
}

interface CustomRequestSummary {
  id: string;
  name: string;
  interest: string;
  budget: string;
  submittedAt: string;
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 1,
    name: "Handwoven Textiles",
    description: "Exquisite silk sarees, cotton fabrics, and traditional weaves from master artisans",
    icon: "🧵",
    price: "₹2,500 - ₹18,000",
    artisans: "25+ Artisans",
    rating: 4.8
  },
  {
    id: 2,
    name: "Clay & Pottery",
    description: "Authentic terracotta, blue pottery, and decorative ceramics handcrafted with love",
    icon: "🏺",
    price: "₹500 - ₹6,500",
    artisans: "18+ Artisans",
    rating: 4.9
  },
  {
    id: 3,
    name: "Wooden Handicrafts",
    description: "Intricate carvings, furniture, and decorative items from traditional woodworkers",
    icon: "🪵",
    price: "₹1,200 - ₹28,000",
    artisans: "32+ Artisans",
    rating: 4.7
  },
  {
    id: 4,
    name: "Metal Crafts",
    description: "Brass sculptures, copper utensils, and silver jewelry from skilled metalworkers",
    icon: "⚱",
    price: "₹800 - ₹12,000",
    artisans: "15+ Artisans",
    rating: 4.6
  },
  {
    id: 5,
    name: "Stone Carvings",
    description: "Marble inlay work, sandstone sculptures, and architectural elements",
    icon: "🗿",
    price: "₹3,000 - ₹55,000",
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

const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "prod-tx-01",
    name: "Banarasi Silk Saree",
    categoryId: 1,
    categoryName: "Handwoven Textiles",
    state: "Uttar Pradesh",
    artisan: "Kashi Loom Collective",
    price: 12500,
    priceLabel: "₹12,500",
    rating: 4.9,
    description: "Pure silk saree woven on handlooms with zari motifs inspired by Ganga ghats.",
    tags: ["Silk", "Wedding", "Heritage"],
    leadTime: "Ships in 3 days",
    sustainable: true,
    isLimited: true,
    image: "https://www.bing.com/th/id/OIP.ExAEcpSn4L9aXrZHfVIZZgHaEJ?w=272&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-tx-02",
    name: "Kanchipuram Tissue Saree",
    categoryId: 1,
    categoryName: "Handwoven Textiles",
    state: "Tamil Nadu",
    artisan: "Thiru Looms Co-op",
    price: 18500,
    priceLabel: "₹18,500",
    rating: 4.8,
    description: "Temple motifs crafted in rich gold tissue with contrast border by fourth-generation weavers.",
    tags: ["Temple Border", "Occasionwear"],
    leadTime: "Made to order in 7 days",
    sustainable: false,
    isLimited: true,
    image: "https://www.bing.com/th/id/OIP.scwM5zLzr9FpSRciS4_SkQHaLI?w=160&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-tx-03",
    name: "Ajrakh Handblock Dupatta",
    categoryId: 1,
    categoryName: "Handwoven Textiles",
    state: "Gujarat",
    artisan: "Kutch Crafts Studio",
    price: 3200,
    priceLabel: "₹3,200",
    rating: 4.7,
    description: "Natural dyed modal dupatta in signature Ajrakh motifs printed under desert moonlight.",
    tags: ["Naturally Dyed", "Block Print"],
    leadTime: "Dispatched in 2 days",
    sustainable: true,
    isLimited: false,
    image: "https://www.bing.com/th/id/OIP.Q4Tm8Dw6eNAx_XPRvrzr0gHaJ4?w=171&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-cl-01",
    name: "Molela Terracotta Shrine",
    categoryId: 2,
    categoryName: "Clay & Pottery",
    state: "Rajasthan",
    artisan: "Bhargava Clay Guild",
    price: 4800,
    priceLabel: "₹4,800",
    rating: 5,
    description: "Earthen deity plaque crafted in Molela village with natural colors and fired in open kilns.",
    tags: ["Festival", "Terracotta"],
    leadTime: "Ships in 4 days",
    sustainable: true,
    isLimited: true,
    image: "https://www.bing.com/th/id/OIP.0zurue2exVySUBS6Oaga0gHaHc?w=206&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-cl-02",
    name: "Jaipur Blue Pottery Set",
    categoryId: 2,
    categoryName: "Clay & Pottery",
    state: "Rajasthan",
    artisan: "Neer Blue Studios",
    price: 2750,
    priceLabel: "₹2,750",
    rating: 4.8,
    description: "Hand-painted dinnerware set using quartz-based blue pottery technique introduced in 17th century.",
    tags: ["Lead Free", "Dinnerware"],
    leadTime: "Ships in 5 days",
    sustainable: true,
    isLimited: false,
    image: "https://www.bing.com/th/id/OIP.JDkUWOlJCX81lrDOOKZNpAHaHa?w=180&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-wood-01",
    name: "Kashmir Walnut Jewellery Box",
    categoryId: 3,
    categoryName: "Wooden Handicrafts",
    state: "Jammu & Kashmir",
    artisan: "Srinagar Craft House",
    price: 5400,
    priceLabel: "₹5,400",
    rating: 4.7,
    description: "Hand-carved walnut wood box with chinar leaf patterns and velvet lining.",
    tags: ["Walnut", "Gift"],
    leadTime: "Ships in 3 days",
    sustainable: true,
    isLimited: true,
    image: "https://www.bing.com/th/id/OIP.zPXnjVQtEjuxYTjf4Gs7sQHaFg?w=262&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-wood-02",
    name: "Bastar Dokra Lamp",
    categoryId: 4,
    categoryName: "Metal Crafts",
    state: "Chhattisgarh",
    artisan: "Bastar Tribal Atelier",
    price: 8600,
    priceLabel: "₹8,600",
    rating: 4.8,
    description: "Lost-wax brass lamp featuring tribal motifs handcrafted by Bastar metalsmiths.",
    tags: ["Dokra", "Collectible"],
    leadTime: "Ships in 6 days",
    sustainable: true,
    isLimited: true,
    image: "https://www.bing.com/th/id/OIP.0W0W0i2aT5mEpZ3OV6iQogHaFj?w=255&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  },
  {
    id: "prod-stone-01",
    name: "Agra Pietra Dura Coasters",
    categoryId: 5,
    categoryName: "Stone Carvings",
    state: "Uttar Pradesh",
    artisan: "Taj Inlay Workshop",
    price: 6100,
    priceLabel: "₹6,100",
    rating: 4.9,
    description: "Marble coasters with semi-precious stone inlay inspired by Taj Mahal geometry.",
    tags: ["Marble", "Inlay"],
    leadTime: "Ships in 4 days",
    sustainable: false,
    isLimited: false,
    image: "https://th.bing.com/th/id/OIP.frxwWvwdJtImCtL1goag6QHaGc?w=252&h=218&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3"
  },
  {
    id: "prod-art-01",
    name: "Madhubani Wedding Scene",
    categoryId: 6,
    categoryName: "Traditional Paintings",
    state: "Bihar",
    artisan: "Sita Devi Collective",
    price: 7200,
    priceLabel: "₹7,200",
    rating: 4.8,
    description: "Hand-painted Madhubani panel on handmade paper using natural pigments from village ponds.",
    tags: ["Folk Art", "Natural Pigments"],
    leadTime: "Ships in 4 days",
    sustainable: true,
    isLimited: true,
    image: "https://i.pinimg.com/originals/d2/c1/83/d2c183b683430111613eebbe3da64605.jpg"
  },
  {
    id: "prod-art-02",
    name: "Warli Celebration Canvas",
    categoryId: 6,
    categoryName: "Traditional Paintings",
    state: "Maharashtra",
    artisan: "Palghar Tribal Studio",
    price: 4200,
    priceLabel: "₹4,200",
    rating: 4.7,
    description: "Minimalist Warli art narrating harvest celebrations painted on treated canvas board.",
    tags: ["Tribal Art", "Minimal"],
    leadTime: "Ships in 3 days",
    sustainable: true,
    isLimited: false,
    image: "https://www.bing.com/th/id/OIP.0idRfmZ4Dqz3rZvOXUU2pwHaHa?w=211&h=211&c=8&rs=1&qlt=90&o=6&cb=12&dpr=1.8&pid=3.1&rm=2"
  }
];

const PRICE_FILTERS: PriceFilter[] = [
  { id: "all", label: "All Budgets", blurb: "Full catalog" },
  { id: "under2000", label: "Under ₹2,000", max: 2000, blurb: "Everyday gifting" },
  { id: "2000to5000", label: "₹2,000 - ₹5,000", min: 2000, max: 5000, blurb: "Popular picks" },
  { id: "5000to15000", label: "₹5,000 - ₹15,000", min: 5000, max: 15000, blurb: "Collectors' edit" },
  { id: "15000plus", label: "₹15,000+", min: 15000, blurb: "Heirloom investments" }
];

const STATS = [
  { icon: Users, label: "Active Artisans", value: "500+" },
  { icon: ShoppingBag, label: "Curated Finds", value: `${MARKETPLACE_PRODUCTS.length}` },
  { icon: Heart, label: "Wishlist Creates", value: "3,200+" },
  { icon: Award, label: "States Covered", value: "28" }
];

const maskEmail = (value: string) => {
  if (!value.includes("@")) return value;
  const [local, domain] = value.split("@");
  const maskedLocal = local.length <= 2
    ? `${local[0] ?? '*'}*`
    : `${local.slice(0, 2)}***`;
  return `${maskedLocal}@${domain}`;
};

const Marketplace = () => {
  const productCategories = PRODUCT_CATEGORIES;
  const marketplaceProducts = MARKETPLACE_PRODUCTS;
  const priceFilters = PRICE_FILTERS;
  const stats = STATS;

  // Context hooks
  const { addToCart, isInCart, getItemQuantity, updateQuantity, removeFromCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | "All">("All");
  const [selectedPriceFilter, setSelectedPriceFilter] = useState<PriceFilterId>("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MarketplaceProduct | null>(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyError, setNotifyError] = useState("");
  const [waitlist, setWaitlist] = useState<string[]>([]);
  const [requestForm, setRequestForm] = useState<CustomRequest>({
    name: "",
    email: "",
    interest: "",
    budget: "",
    message: ""
  });
  const [requestErrors, setRequestErrors] = useState<Partial<Record<keyof CustomRequest, string>>>({});
  const [submittedRequests, setSubmittedRequests] = useState<CustomRequestSummary[]>([]);
  const [requestSuccess, setRequestSuccess] = useState(false);

  const priceFilter = priceFilters.find(filter => filter.id === selectedPriceFilter);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return marketplaceProducts.filter(product => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.artisan.toLowerCase().includes(normalizedSearch) ||
        product.state.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        selectedCategoryId === "All" || product.categoryId === selectedCategoryId;

      const matchesFavorites = !showFavoritesOnly || isInWishlist(product.id);

      const matchesPrice = !priceFilter
        ? true
        : (priceFilter.min === undefined || product.price >= priceFilter.min) &&
          (priceFilter.max === undefined || product.price <= priceFilter.max);

      return matchesSearch && matchesCategory && matchesPrice && matchesFavorites;
    });
  }, [isInWishlist, marketplaceProducts, priceFilter, searchTerm, selectedCategoryId, showFavoritesOnly]);

  const handleToggleWishlist = (product: MarketplaceProduct) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        priceLabel: product.priceLabel,
        image: product.image,
        artisan: product.artisan,
        state: product.state,
        categoryName: product.categoryName,
        rating: product.rating
      });
    }
  };

  const handleAddToCart = (product: MarketplaceProduct) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      priceLabel: product.priceLabel,
      image: product.image,
      artisan: product.artisan,
      state: product.state
    });
  };

  const handleNotifySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!notifyEmail.trim()) {
      setNotifyError("Please add your email so we can reach you.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notifyEmail.trim())) {
      setNotifyError("That email looks off. Try again?");
      return;
    }

    setWaitlist(prev => [notifyEmail.trim(), ...prev].slice(0, 5));
    setNotifyEmail("");
    setNotifyError("");
  };

  const handleRequestChange = (field: keyof CustomRequest) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setRequestForm(prev => ({ ...prev, [field]: event.target.value }));
    setRequestErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleRequestSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: Partial<Record<keyof CustomRequest, string>> = {};

    if (!requestForm.name.trim()) {
      errors.name = "Please share your name.";
    }
    if (!requestForm.email.trim()) {
      errors.email = "Email helps us confirm availability.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestForm.email.trim())) {
      errors.email = "We need a valid email to reply.";
    }
    if (!requestForm.interest) {
      errors.interest = "Pick the craft form you're excited about.";
    }
    if (!requestForm.budget) {
      errors.budget = "Select a comfortable budget band.";
    }
    if (!requestForm.message.trim() || requestForm.message.trim().length < 20) {
      errors.message = "Tell us a little more (20+ characters).";
    }

    setRequestErrors(errors);

    if (Object.keys(errors).length > 0) {
      setRequestSuccess(false);
      return;
    }

    const summary: CustomRequestSummary = {
      id: Date.now().toString(36),
      name: requestForm.name.trim(),
      interest: requestForm.interest,
      budget: requestForm.budget,
      submittedAt: new Date().toLocaleString("en-IN", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setSubmittedRequests(prev => [summary, ...prev].slice(0, 4));
    setRequestForm({ name: "", email: "", interest: "", budget: "", message: "" });
    setRequestSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
      <Navigation />

      <main className="pt-24 flex-grow">
        <div className="container mx-auto px-4 md:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-orange-100 text-orange-700 px-6 py-3 rounded-full mb-6">
              <ShoppingBag className="w-6 h-6" />
              <span className="font-semibold text-lg">Indian Tales Artisan Marketplace</span>
              <Sparkles className="w-5 h-5" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Indian Artisan Marketplace
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
              Shop authentic handcrafted treasures from India's most skilled artisans. Every purchase
              supports traditional craft communities and keeps centuries-old techniques alive.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-orange-600 font-semibold">🛒 Shop Now</span>
              </div>
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-green-600 font-semibold">🌱 Direct from Artisans</span>
              </div>
              <div className="bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <span className="text-blue-600 font-semibold">🏆 Authentic & Certified</span>
              </div>
            </div>

            <form onSubmit={handleNotifySubmit} className="bg-white/90 backdrop-blur-lg rounded-3xl p-6 md:p-10 shadow-xl max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                Be the first to step into the marketplace
              </h2>
              <p className="text-gray-600 mb-6">
                Join our early access circle and receive curated craft drops, launch invites, and collector-only offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={notifyEmail}
                  onChange={(event) => setNotifyEmail(event.target.value)}
                  className="bg-white/90 border-orange-200 focus-visible:ring-orange-500"
                />
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-3"
                >
                  <Bell className="w-5 h-5 mr-2" />
                  Notify Me
                </Button>
              </div>
              {notifyError && <p className="text-sm text-red-600 mt-3">{notifyError}</p>}
              {!notifyError && waitlist.length > 0 && (
                <div className="text-sm text-gray-500 mt-4 flex flex-wrap justify-center gap-3">
                  {waitlist.map(email => (
                    <span key={email} className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1 rounded-full">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {maskEmail(email)} joined
                    </span>
                  ))}
                </div>
              )}
              <div className="text-sm text-gray-500 mt-4">
                🎁 Early subscribers get 20% off their first purchase
              </div>
            </form>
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

          {/* Product Collection */}
          <section className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Authentic Indian Crafts</h2>
                <p className="text-gray-600">
                  Browse, shop, and add to cart your favorite handcrafted treasures from master artisans.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-4 h-4 text-rose-500" /> Wishlist
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShoppingBag className="w-4 h-4 text-orange-500" /> {filteredProducts.length} products
                </span>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6">
                <div className="relative w-full lg:max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search by craft, artisan or region"
                    className="pl-10 bg-white/90 border-gray-200 focus-visible:ring-orange-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                    <Filter className="w-4 h-4" /> Price
                  </div>
                  {priceFilters.map(filter => (
                    <Button
                      key={filter.id}
                      type="button"
                      variant={selectedPriceFilter === filter.id ? "default" : "outline"}
                      onClick={() => setSelectedPriceFilter(filter.id)}
                      className={`rounded-full px-4 ${
                        selectedPriceFilter === filter.id
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 border-none text-white"
                          : "border-gray-200 text-gray-600 hover:bg-orange-50"
                      }`}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Button
                  type="button"
                  variant={selectedCategoryId === "All" ? "default" : "outline"}
                  onClick={() => setSelectedCategoryId("All")}
                  className={`rounded-full ${
                    selectedCategoryId === "All"
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 border-none text-white"
                      : "border-gray-200 text-gray-600 hover:bg-orange-50"
                  }`}
                >
                  All crafts
                </Button>
                {productCategories.map(category => (
                  <Button
                    key={category.id}
                    type="button"
                    variant={selectedCategoryId === category.id ? "default" : "outline"}
                    onClick={() => setSelectedCategoryId(category.id)}
                    className={`rounded-full ${
                      selectedCategoryId === category.id
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 border-none text-white"
                        : "border-gray-200 text-gray-600 hover:bg-orange-50"
                    }`}
                  >
                    {category.name}
                  </Button>
                ))}
                <Button
                  type="button"
                  variant={showFavoritesOnly ? "default" : "outline"}
                  onClick={() => setShowFavoritesOnly(prev => !prev)}
                  className={`rounded-full ${
                    showFavoritesOnly
                      ? "bg-rose-500/90 border-none text-white"
                      : "border-gray-200 text-gray-600 hover:bg-rose-50"
                  }`}
                >
                  <Heart className="w-4 h-4 mr-2" /> Wishlist only
                </Button>
              </div>

              {priceFilter?.blurb && (
                <p className="text-sm text-gray-500 mb-6">{priceFilter.blurb}</p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="relative bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.isLimited && (
                          <Badge className="bg-rose-500/90 text-white">Limited</Badge>
                        )}
                        {product.sustainable && (
                          <Badge className="bg-green-500/80 text-white">Sustainable</Badge>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => handleToggleWishlist(product)}
                        className={`absolute top-3 right-3 rounded-full bg-white/90 hover:bg-white ${
                          isInWishlist(product.id) ? "text-rose-500" : "text-gray-600"
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                      </Button>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-500">{product.artisan}</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-yellow-600">
                          <Star className="w-4 h-4 fill-current" />
                          {product.rating.toFixed(1)}
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>

                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-1 text-orange-600 font-semibold">
                          <IndianRupee className="w-4 h-4" /> {product.priceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-gray-500">
                          <Clock className="w-4 h-4" /> {product.leadTime}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs text-gray-600">
                          <MapPin className="w-3 h-3 mr-1" />
                          {product.state}
                        </Badge>
                        <Badge variant="outline" className="text-xs text-gray-600">
                          <Layers className="w-3 h-3 mr-1" />
                          {product.categoryName}
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        {isInCart(product.id) ? (
                          <div className="flex items-center justify-between border border-orange-200 rounded-lg px-3 py-2">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(product.id, getItemQuantity(product.id) - 1)}
                              className="h-8 w-8 p-0 text-orange-600"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="text-sm font-semibold text-gray-900">
                              {getItemQuantity(product.id)} in cart
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(product.id, getItemQuantity(product.id) + 1)}
                              className="h-8 w-8 p-0 text-orange-600"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600"
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                        )}
                        
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleToggleWishlist(product)}
                            className={`flex-1 border-orange-200 ${
                              isInWishlist(product.id)
                                ? "bg-rose-50 text-rose-600 border-rose-200"
                                : "hover:bg-orange-50 text-orange-600"
                            }`}
                          >
                            <Heart className={`w-4 h-4 mr-2 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                            {isInWishlist(product.id) ? "Saved" : "Wishlist"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            className="flex-1 border-gray-200 hover:bg-gray-50"
                            onClick={() => setSelectedProduct(product)}
                          >
                            Quick view
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">No crafts match your filters yet</h3>
                  <p className="text-gray-500 mb-6">
                    Adjust your budget range or switch categories to explore more handcrafted treasures.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-gray-200"
                    onClick={() => {
                      setSelectedCategoryId("All");
                      setSelectedPriceFilter("all");
                      setShowFavoritesOnly(false);
                      setSearchTerm("");
                    }}
                  >
                    Reset filters
                  </Button>
                </div>
              )}
            </div>
          </section>

          {/* Custom Order Request */}
          <section className="mb-20">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
                <div className="flex items-start gap-4 mb-6">
                  <Palette className="w-12 h-12 text-orange-500" />
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">Commission a Custom Piece</h2>
                    <p className="text-gray-600 mt-2">
                      Tell us what you're dreaming of and we'll connect you with the right artisan collective.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleRequestSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Name</label>
                    <Input
                      value={requestForm.name}
                      onChange={handleRequestChange("name")}
                      placeholder="Your full name"
                      className="bg-white/90 border-gray-200"
                    />
                    {requestErrors.name && <p className="text-sm text-red-600 mt-1">{requestErrors.name}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                    <Input
                      type="email"
                      value={requestForm.email}
                      onChange={handleRequestChange("email")}
                      placeholder="name@email.com"
                      className="bg-white/90 border-gray-200"
                    />
                    {requestErrors.email && <p className="text-sm text-red-600 mt-1">{requestErrors.email}</p>}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Craft Interest</label>
                      <select
                        value={requestForm.interest}
                        onChange={handleRequestChange("interest")}
                        className="w-full rounded-md border border-gray-200 bg-white/90 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select a craft form</option>
                        {productCategories.map(category => (
                          <option key={category.id} value={category.name}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                      {requestErrors.interest && <p className="text-sm text-red-600 mt-1">{requestErrors.interest}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Budget</label>
                      <select
                        value={requestForm.budget}
                        onChange={handleRequestChange("budget")}
                        className="w-full rounded-md border border-gray-200 bg-white/90 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select a range</option>
                        <option value="Under ₹5,000">Under ₹5,000</option>
                        <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                        <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                        <option value="₹30,000+">₹30,000+</option>
                      </select>
                      {requestErrors.budget && <p className="text-sm text-red-600 mt-1">{requestErrors.budget}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Tell us more</label>
                    <Textarea
                      value={requestForm.message}
                      onChange={handleRequestChange("message")}
                      placeholder="Share themes, colours, occasions, or inspiration for the artisan (20+ characters)."
                      className="min-h-[140px] bg-white/90 border-gray-200"
                    />
                    {requestErrors.message && <p className="text-sm text-red-600 mt-1">{requestErrors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit request
                  </Button>

                  {requestSuccess && (
                    <div className="flex items-center gap-3 text-sm text-green-600 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                      <CheckCircle className="w-4 h-4" />
                      Request received! Our craft concierge will respond within 48 hours.
                    </div>
                  )}
                </form>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Recent bespoke interests</h3>
                <p className="text-sm text-gray-600 mb-6">
                  See the kind of handcrafted pieces collectors are designing with our artisans this week.
                </p>

                {submittedRequests.length === 0 ? (
                  <div className="border border-dashed border-orange-200 rounded-2xl p-6 text-center text-sm text-gray-500">
                    Your brief could be the first story here. Share what you are dreaming of!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {submittedRequests.map(request => (
                      <div key={request.id} className="border border-orange-100 rounded-2xl p-5 bg-white/90 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{request.name}</h4>
                          <span className="text-xs text-gray-500">{request.submittedAt}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-sm">
                          <Badge className="bg-orange-100 text-orange-700">{request.interest}</Badge>
                          <Badge variant="outline" className="text-gray-600 border-gray-200">{request.budget}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-3xl bg-white/95 backdrop-blur-sm">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold text-gray-900">
                  {selectedProduct.name}
                </DialogTitle>
                <DialogDescription className="text-sm text-gray-500">
                  Crafted by {selectedProduct.artisan} · {selectedProduct.state}
                </DialogDescription>
              </DialogHeader>
              <div className="grid md:grid-cols-[1.2fr_1fr] gap-6">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <ScrollArea className="h-full max-h-[420px] pr-2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-gray-700 border-gray-200">
                        <Layers className="w-3 h-3 mr-1" />
                        {selectedProduct.categoryName}
                      </Badge>
                      {selectedProduct.isLimited && <Badge className="bg-rose-500/90 text-white">Limited release</Badge>}
                      {isInWishlist(selectedProduct.id) && <Badge className="bg-rose-100 text-rose-600">In wishlist</Badge>}
                      {isInCart(selectedProduct.id) && <Badge className="bg-orange-100 text-orange-600">In cart ({getItemQuantity(selectedProduct.id)})</Badge>}
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">{selectedProduct.description}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-4 h-4 text-orange-500" />
                        <span className="font-semibold text-gray-900">{selectedProduct.priceLabel}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <Clock className="w-4 h-4" />
                        {selectedProduct.leadTime}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        Crafted in {selectedProduct.state}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs text-gray-600 border-gray-200">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3">
                      {isInCart(selectedProduct.id) ? (
                        <div className="flex items-center justify-between border border-orange-200 rounded-lg px-3 py-2 bg-orange-50">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(selectedProduct.id, getItemQuantity(selectedProduct.id) - 1)}
                            className="h-8 w-8 p-0 text-orange-600"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="text-sm font-semibold text-gray-900">
                            {getItemQuantity(selectedProduct.id)} in cart
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(selectedProduct.id, getItemQuantity(selectedProduct.id) + 1)}
                            className="h-8 w-8 p-0 text-orange-600"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          type="button"
                          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600"
                          onClick={() => handleAddToCart(selectedProduct)}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart - {selectedProduct.priceLabel}
                        </Button>
                      )}
                      
                      <Button
                        type="button"
                        variant="outline"
                        className={`border-rose-200 ${
                          isInWishlist(selectedProduct.id)
                            ? "bg-rose-50 text-rose-600"
                            : "text-rose-600 hover:bg-rose-50"
                        }`}
                        onClick={() => handleToggleWishlist(selectedProduct)}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${isInWishlist(selectedProduct.id) ? 'fill-current' : ''}`} />
                        {isInWishlist(selectedProduct.id) ? "Remove from wishlist" : "Add to wishlist"}
                      </Button>
                      
                      <Button
                        type="button"
                        variant="outline"
                        className="border-gray-200 text-gray-600 hover:bg-gray-50"
                        onClick={() => setSelectedProduct(null)}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </ScrollArea>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Marketplace;