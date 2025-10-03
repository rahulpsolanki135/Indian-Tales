import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MapPin, 
  Camera, 
  Calendar, 
  Crown, 
  X, 
  Building, 
  ArrowRight, 
  Ruler, 
  Users, 
  Info, 
  Landmark, 
  Heart, 
  Globe, 
  Star 
} from "lucide-react";

interface StateInfo {
  name: string;
  capital: string;
  description: string;
  heritage: string[];
  culture: string;
  monuments: string[];
  festivals: string[];
  languages: string[];
  famousFor: string[];
  image: string;
  established: string;
  area: string;
  population: string;
}

const stateUTInfo: StateInfo[] = [
  {
    name: "Gujarat",
    capital: "Gandhinagar",
    description: "Gujarat, located on India's western coast, is renowned for its rich cultural heritage, vibrant festivals, and architectural marvels. Known as the 'Jewel of Western India', it's the birthplace of Mahatma Gandhi and a major industrial hub.",
    heritage: ["Harappan Civilization sites", "Mughal Architecture", "Jain Temples", "Step Wells (Vavs)"],
    culture: "Gujarat boasts a colorful culture with traditional dance forms like Garba and Dandiya, celebrated during Navratri. The state is famous for its vegetarian cuisine, textiles, and handicrafts.",
    monuments: [
      "Rani ki Vav (UNESCO World Heritage Site)",
      "Dholavira (Harappan site)",
      "Sun Temple at Modhera",
      "Champaner-Pavagadh Archaeological Park",
      "Sabarmati Ashram",
      "Statue of Unity (World's tallest statue)"
    ],
    festivals: ["Navratri", "Kite Festival (Uttarayan)", "Rann Utsav", "Janmashtami"],
    languages: ["Gujarati", "Hindi", "English"],
    famousFor: ["Textiles", "Diamonds", "Petrochemicals", "Salt production", "Handicrafts"],
    image: "/api/placeholder/600/400",
    established: "1960",
    area: "196,244 km²",
    population: "60.4 million"
  },
  {
    name: "Rajasthan",
    capital: "Jaipur",
    description: "Rajasthan, the 'Land of Kings', is India's largest state known for its royal palaces, desert landscapes, and vibrant culture. It's home to magnificent forts, colorful festivals, and rich traditions.",
    heritage: ["Rajput Architecture", "Mughal Influence", "Desert Culture", "Royal Palaces"],
    culture: "Famous for folk music and dance, colorful attire, and hospitality. The state celebrates its royal heritage through various festivals and cultural performances.",
    monuments: [
      "Amber Fort, Jaipur",
      "Mehrangarh Fort, Jodhpur",
      "City Palace, Udaipur",
      "Jaisalmer Fort",
      "Hawa Mahal, Jaipur",
      "Dilwara Temples, Mount Abu"
    ],
    festivals: ["Desert Festival", "Pushkar Fair", "Teej", "Gangaur"],
    languages: ["Rajasthani", "Hindi", "English"],
    famousFor: ["Royal palaces", "Desert safari", "Handicrafts", "Jewelry", "Folk music"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "342,239 km²",
    population: "68.5 million"
  },
  {
    name: "Maharashtra",
    capital: "Mumbai",
    description: "Maharashtra is India's second-most populous state and a major economic powerhouse. Home to Bollywood, it blends modernity with rich historical heritage, from ancient caves to colonial architecture.",
    heritage: ["Maratha Empire", "Buddhist Caves", "Colonial Architecture", "Industrial Heritage"],
    culture: "Known for its progressive outlook, film industry, and diverse cultural festivals. The state has a rich tradition of arts, literature, and social reform movements.",
    monuments: [
      "Ajanta and Ellora Caves (UNESCO)",
      "Chhatrapati Shivaji Terminus (UNESCO)",
      "Gateway of India",
      "Elephanta Caves",
      "Shaniwar Wada, Pune",
      "Raigad Fort"
    ],
    festivals: ["Ganesh Chaturthi", "Gudi Padwa", "Navratri", "Diwali"],
    languages: ["Marathi", "Hindi", "English"],
    famousFor: ["Bollywood", "Industrial hub", "IT sector", "Textiles", "Sugar production"],
    image: "/api/placeholder/600/400",
    established: "1960",
    area: "307,713 km²",
    population: "112.4 million"
  },
  {
    name: "Tamil Nadu",
    capital: "Chennai",
    description: "Tamil Nadu, in southern India, is known for its ancient Dravidian culture, magnificent temples, classical arts, and rich literary heritage. It's one of India's most industrialized states.",
    heritage: ["Dravidian Architecture", "Chola Dynasty", "Pallava Dynasty", "Temple Culture"],
    culture: "Rich in classical dance (Bharatanatyam), music (Carnatic), and literature. Known for its elaborate temple festivals and traditional arts.",
    monuments: [
      "Brihadeeswarar Temple, Thanjavur (UNESCO)",
      "Mahabalipuram monuments (UNESCO)",
      "Meenakshi Temple, Madurai",
      "Kanchipuram Temples",
      "Fort St. George, Chennai",
      "Rameswaram Temple"
    ],
    festivals: ["Pongal", "Diwali", "Navratri", "Temple festivals"],
    languages: ["Tamil", "English", "Telugu"],
    famousFor: ["Classical dance", "Temple architecture", "Silk sarees", "Automobiles", "IT industry"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "130,060 km²",
    population: "72.1 million"
  },
  {
    name: "Kerala",
    capital: "Thiruvananthapuram",
    description: "Kerala, 'God's Own Country', is famous for its backwaters, lush greenery, Ayurveda, and high literacy rate. It's a tropical paradise with rich cultural traditions.",
    heritage: ["Spice Trade History", "Colonial Influence", "Maritime Heritage", "Ayurvedic Tradition"],
    culture: "Known for classical arts like Kathakali, Mohiniyattam, and traditional music. Famous for its festivals, boat races, and martial arts (Kalaripayattu).",
    monuments: [
      "Padmanabhaswamy Temple",
      "Chinese Fishing Nets, Kochi",
      "Mattancherry Palace",
      "Bekal Fort",
      "Krishnapuram Palace",
      "St. Francis Church, Kochi"
    ],
    festivals: ["Onam", "Thrissur Pooram", "Vishu", "Boat races"],
    languages: ["Malayalam", "English", "Tamil"],
    famousFor: ["Backwaters", "Ayurveda", "Spices", "Coconut", "Tourism"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "38,852 km²",
    population: "33.4 million"
  },
  {
    name: "West Bengal",
    capital: "Kolkata",
    description: "West Bengal, in eastern India, is known for its intellectual heritage, cultural richness, and artistic traditions. Kolkata was the former capital of British India.",
    heritage: ["British Colonial Heritage", "Bengali Renaissance", "Mughal Architecture", "Terracotta Temples"],
    culture: "Rich in literature, music, cinema, and arts. Known for Durga Puja celebrations, classical music, and intellectual discourse.",
    monuments: [
      "Victoria Memorial, Kolkata",
      "Howrah Bridge",
      "Dakshineswar Temple",
      "Sundarbans (UNESCO)",
      "Bishnupur Terracotta Temples",
      "Hazarduari Palace"
    ],
    festivals: ["Durga Puja", "Kali Puja", "Poila Boishakh", "Saraswati Puja"],
    languages: ["Bengali", "Hindi", "English"],
    famousFor: ["Literature", "Cinema", "Sweets", "Handloom", "Fish cuisine"],
    image: "/api/placeholder/600/400",
    established: "1947",
    area: "88,752 km²",
    population: "91.3 million"
  },
  // Simplified entries for other states to demonstrate functionality
  { name: "Andhra Pradesh", capital: "Amaravati", description: "Known for its rich cultural heritage and Buddhist sites.", heritage: ["Buddhist Heritage"], culture: "Rich in classical dance and music", monuments: ["Tirumala Temple"], festivals: ["Ugadi"], languages: ["Telugu"], famousFor: ["Spices", "Pearls"], image: "/api/placeholder/600/400", established: "1956", area: "160,205 km²", population: "49.4 million" },
  { name: "Arunachal Pradesh", capital: "Itanagar", description: "The 'Land of Rising Sun' with diverse tribal culture.", heritage: ["Tribal Culture"], culture: "Diverse tribal traditions", monuments: ["Tawang Monastery"], festivals: ["Losar"], languages: ["Hindi", "English"], famousFor: ["Tribal crafts"], image: "/api/placeholder/600/400", established: "1987", area: "83,743 km²", population: "1.4 million" },
  { name: "Assam", capital: "Dispur", description: "Known for tea gardens and rich biodiversity.", heritage: ["Ahom Dynasty"], culture: "Rich in dance and music", monuments: ["Kamakhya Temple"], festivals: ["Bihu"], languages: ["Assamese"], famousFor: ["Tea", "Silk"], image: "/api/placeholder/600/400", established: "1947", area: "78,438 km²", population: "31.2 million" },
  { name: "Bihar", capital: "Patna", description: "Land of Buddha and ancient universities.", heritage: ["Buddhist Heritage"], culture: "Ancient learning center", monuments: ["Nalanda University"], festivals: ["Chhath Puja"], languages: ["Hindi"], famousFor: ["Buddhism", "History"], image: "/api/placeholder/600/400", established: "1947", area: "94,163 km²", population: "104.1 million" },
  { name: "Chhattisgarh", capital: "Raipur", description: "Rich in tribal culture and natural resources.", heritage: ["Tribal Heritage"], culture: "Tribal traditions", monuments: ["Chitrakote Falls"], festivals: ["Bastar Dussehra"], languages: ["Hindi"], famousFor: ["Minerals", "Forests"], image: "/api/placeholder/600/400", established: "2000", area: "135,192 km²", population: "25.5 million" },
  { name: "Goa", capital: "Panaji", description: "Famous for beaches and Portuguese heritage.", heritage: ["Portuguese Colonial"], culture: "Beach culture", monuments: ["Basilica of Bom Jesus"], festivals: ["Carnival"], languages: ["Konkani"], famousFor: ["Beaches", "Tourism"], image: "/api/placeholder/600/400", established: "1987", area: "3,702 km²", population: "1.5 million" },
  { name: "Haryana", capital: "Chandigarh", description: "Agricultural hub with rich folklore.", heritage: ["Indus Valley"], culture: "Folk traditions", monuments: ["Kurukshetra"], festivals: ["Teej"], languages: ["Haryanvi"], famousFor: ["Agriculture", "Sports"], image: "/api/placeholder/600/400", established: "1966", area: "44,212 km²", population: "25.4 million" },
  { name: "Himachal Pradesh", capital: "Shimla", description: "Hill station paradise with mountain culture.", heritage: ["Hill Culture"], culture: "Mountain traditions", monuments: ["Shimla Ridge"], festivals: ["Dussehra"], languages: ["Hindi"], famousFor: ["Tourism", "Apples"], image: "/api/placeholder/600/400", established: "1971", area: "55,673 km²", population: "6.9 million" },
  { name: "Jharkhand", capital: "Ranchi", description: "Land of forests and minerals.", heritage: ["Tribal Heritage"], culture: "Tribal culture", monuments: ["Deoghar Temple"], festivals: ["Sarhul"], languages: ["Hindi"], famousFor: ["Minerals", "Forests"], image: "/api/placeholder/600/400", established: "2000", area: "79,716 km²", population: "33.0 million" },
  { name: "Karnataka", capital: "Bangalore", description: "IT capital with rich historical heritage.", heritage: ["Vijayanagara Empire"], culture: "Classical music and dance", monuments: ["Hampi"], festivals: ["Mysore Dasara"], languages: ["Kannada"], famousFor: ["IT industry", "Silk"], image: "/api/placeholder/600/400", established: "1956", area: "191,791 km²", population: "61.1 million" },
  { name: "Madhya Pradesh", capital: "Bhopal", description: "Heart of India with rich cultural heritage.", heritage: ["Central Indian Culture"], culture: "Diverse traditions", monuments: ["Khajuraho Temples"], festivals: ["Navratri"], languages: ["Hindi"], famousFor: ["Temples", "Wildlife"], image: "/api/placeholder/600/400", established: "1956", area: "308,252 km²", population: "72.6 million" },
  // Add more states with basic info for demonstration
  { name: "Manipur", capital: "Imphal", description: "Land of jewels with rich martial arts tradition.", heritage: ["Martial Arts"], culture: "Dance and martial arts", monuments: ["Kangla Palace"], festivals: ["Lai Haraoba"], languages: ["Manipuri"], famousFor: ["Dance", "Handicrafts"], image: "/api/placeholder/600/400", established: "1972", area: "22,327 km²", population: "2.9 million" },
  { name: "Meghalaya", capital: "Shillong", description: "Abode of clouds with matrilineal society.", heritage: ["Matrilineal Society"], culture: "Tribal culture", monuments: ["Living Root Bridges"], festivals: ["Shad Suk Mynsiem"], languages: ["Khasi"], famousFor: ["Rain", "Music"], image: "/api/placeholder/600/400", established: "1972", area: "22,429 km²", population: "3.0 million" },
  { name: "Mizoram", capital: "Aizawl", description: "Land of blue mountains.", heritage: ["Mizo Culture"], culture: "Tribal traditions", monuments: ["Mizoram State Museum"], festivals: ["Chapchar Kut"], languages: ["Mizo"], famousFor: ["Bamboo", "Handloom"], image: "/api/placeholder/600/400", established: "1987", area: "21,081 km²", population: "1.1 million" },
  { name: "Nagaland", capital: "Kohima", description: "Land of festivals with warrior tribes.", heritage: ["Warrior Culture"], culture: "Tribal festivals", monuments: ["Kohima War Cemetery"], festivals: ["Hornbill Festival"], languages: ["English"], famousFor: ["Festivals", "Handicrafts"], image: "/api/placeholder/600/400", established: "1963", area: "16,579 km²", population: "2.0 million" },
  { name: "Odisha", capital: "Bhubaneshwar", description: "Temple city with classical dance heritage.", heritage: ["Temple Architecture"], culture: "Classical dance", monuments: ["Konark Sun Temple"], festivals: ["Jagannath Rath Yatra"], languages: ["Odia"], famousFor: ["Temples", "Handicrafts"], image: "/api/placeholder/600/400", established: "1936", area: "155,707 km²", population: "42.0 million" },
  { name: "Punjab", capital: "Chandigarh", description: "Land of five rivers and Sikh heritage.", heritage: ["Sikh Heritage"], culture: "Bhangra and Punjabi culture", monuments: ["Golden Temple"], festivals: ["Baisakhi"], languages: ["Punjabi"], famousFor: ["Agriculture", "Music"], image: "/api/placeholder/600/400", established: "1966", area: "50,362 km²", population: "27.7 million" },
  { name: "Sikkim", capital: "Gangtok", description: "Himalayan state with Buddhist culture.", heritage: ["Buddhist Heritage"], culture: "Buddhist traditions", monuments: ["Rumtek Monastery"], festivals: ["Losar"], languages: ["Nepali"], famousFor: ["Tourism", "Organic farming"], image: "/api/placeholder/600/400", established: "1975", area: "7,096 km²", population: "0.6 million" },
  { name: "Telangana", capital: "Hyderabad", description: "Known for IT industry and Nizami culture.", heritage: ["Nizami Heritage"], culture: "Deccan culture", monuments: ["Charminar"], festivals: ["Bonalu"], languages: ["Telugu"], famousFor: ["IT industry", "Pearls"], image: "/api/placeholder/600/400", established: "2014", area: "112,077 km²", population: "35.0 million" },
  { name: "Tripura", capital: "Agartala", description: "Land of diverse tribes and bamboo.", heritage: ["Tribal Heritage"], culture: "Tribal culture", monuments: ["Ujjayanta Palace"], festivals: ["Garia Puja"], languages: ["Bengali"], famousFor: ["Bamboo", "Handicrafts"], image: "/api/placeholder/600/400", established: "1972", area: "10,486 km²", population: "3.7 million" },
  { name: "Uttar Pradesh", capital: "Lucknow", description: "Most populous state with Taj Mahal.", heritage: ["Mughal Heritage"], culture: "Diverse cultural heritage", monuments: ["Taj Mahal"], festivals: ["Diwali"], languages: ["Hindi"], famousFor: ["Monuments", "Handicrafts"], image: "/api/placeholder/600/400", established: "1947", area: "240,928 km²", population: "199.8 million" },
  { name: "Uttarakhand", capital: "Dehradun", description: "Land of gods with Himalayan heritage.", heritage: ["Himalayan Culture"], culture: "Mountain culture", monuments: ["Kedarnath Temple"], festivals: ["Nanda Devi Fair"], languages: ["Hindi"], famousFor: ["Pilgrimage", "Adventure sports"], image: "/api/placeholder/600/400", established: "2000", area: "53,483 km²", population: "10.1 million" },
  // Union Territories
  { name: "Andaman and Nicobar Islands", capital: "Port Blair", description: "Tropical paradise with tribal culture.", heritage: ["Tribal Heritage"], culture: "Island culture", monuments: ["Cellular Jail"], festivals: ["Island Festival"], languages: ["Hindi"], famousFor: ["Beaches", "Marine life"], image: "/api/placeholder/600/400", established: "1956", area: "8,249 km²", population: "0.4 million" },
  { name: "Chandigarh", capital: "Chandigarh", description: "Planned city known for architecture.", heritage: ["Modern Architecture"], culture: "Urban culture", monuments: ["Rock Garden"], festivals: ["Rose Festival"], languages: ["Hindi"], famousFor: ["Architecture", "Gardens"], image: "/api/placeholder/600/400", established: "1966", area: "114 km²", population: "1.1 million" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", capital: "Daman", description: "Coastal territory with Portuguese heritage.", heritage: ["Portuguese Heritage"], culture: "Coastal culture", monuments: ["Diu Fort"], festivals: ["Christmas"], languages: ["Gujarati"], famousFor: ["Beaches"], image: "/api/placeholder/600/400", established: "2020", area: "603 km²", population: "0.6 million" },
  { name: "Delhi (NCT)", capital: "Delhi", description: "National capital with rich historical heritage.", heritage: ["Mughal Heritage"], culture: "Cosmopolitan culture", monuments: ["Red Fort"], festivals: ["Diwali"], languages: ["Hindi"], famousFor: ["History", "Politics"], image: "/api/placeholder/600/400", established: "1911", area: "1,484 km²", population: "16.8 million" },
  { name: "Jammu and Kashmir", capital: "Srinagar/Jammu", description: "Paradise on earth with diverse culture.", heritage: ["Kashmir Heritage"], culture: "Diverse traditions", monuments: ["Dal Lake"], festivals: ["Amarnath Yatra"], languages: ["Kashmiri"], famousFor: ["Tourism", "Handicrafts"], image: "/api/placeholder/600/400", established: "2019", area: "55,673 km²", population: "12.5 million" },
  { name: "Ladakh", capital: "Leh", description: "Land of high passes with Buddhist culture.", heritage: ["Buddhist Heritage"], culture: "Tibetan Buddhism", monuments: ["Leh Palace"], festivals: ["Hemis Festival"], languages: ["Ladakhi"], famousFor: ["Adventure tourism"], image: "/api/placeholder/600/400", established: "2019", area: "59,146 km²", population: "0.3 million" },
  { name: "Lakshadweep", capital: "Kavaratti", description: "Coral islands with marine heritage.", heritage: ["Marine Heritage"], culture: "Island culture", monuments: ["Agatti Island"], festivals: ["Eid"], languages: ["Malayalam"], famousFor: ["Coral reefs"], image: "/api/placeholder/600/400", established: "1956", area: "32 km²", population: "0.06 million" },
  { name: "Puducherry", capital: "Puducherry", description: "French colonial heritage territory.", heritage: ["French Colonial"], culture: "French influence", monuments: ["French Quarter"], festivals: ["French Festival"], languages: ["Tamil"], famousFor: ["French architecture"], image: "/api/placeholder/600/400", established: "1963", area: "492 km²", population: "1.2 million" },
];

const States = () => {
  const [selectedState, setSelectedState] = useState<StateInfo | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleStateClick = (state: StateInfo) => {
    setSelectedState(state);
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <Navigation />
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          {/* Enhanced Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full mb-6">
              <Star className="w-5 h-5" />
              <span className="font-semibold">India's Heritage Map</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Explore India's Living Heritage
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Journey through 28 states and 8 union territories, each with unique cultures, monuments, and traditions 
              that have flourished for millennia.
            </p>
            <div className="flex items-center justify-center gap-8 text-sm text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>28 States</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>8 Union Territories</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>5000+ Years of Heritage</span>
              </div>
            </div>
          </div>

          {/* Enhanced States Grid Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Interactive Heritage Explorer</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Click on any state or union territory to discover its rich heritage, iconic monuments, and cultural treasures.
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-orange-200/50">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {stateUTInfo.map((item, index) => (
                  <div
                    key={item.name}
                    className="group bg-white rounded-xl shadow-md hover:shadow-xl p-5 text-left hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-orange-100 hover:border-orange-300 animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => handleStateClick(item)}
                  >
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                        <MapPin className="text-white" size={18} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                          {item.name}
                        </h2>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Building className="mr-1" size={12} />
                          <span>{item.capital}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <Badge 
                        variant="outline" 
                        className="text-xs bg-orange-50 border-orange-200 text-orange-700 group-hover:bg-orange-100 transition-colors"
                      >
                        Est. {item.established}
                      </Badge>
                      <div className="flex items-center text-orange-500 group-hover:text-orange-600 transition-colors">
                        <span className="text-sm font-medium mr-2">Explore</span>
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Map Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Interactive India Map</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Explore India's geographical diversity and heritage locations through our interactive map experience.
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Map Container with Enhanced Styling */}
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-orange-200/50 hover:border-orange-300/70 transition-all duration-500">
              {/* Map Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">India Heritage Map</h3>
                      <p className="text-sm text-orange-100">Interactive exploration of cultural sites</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>Live Map</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Content */}
              <div className="relative">
                <iframe
                  title="Interactive India Heritage Map"
                  src="https://www.google.com/maps/d/embed?mid=1qljNjqtJ0nkzEDCaESC6M_kkVhmU7vs&ehbc=2E312F" 
                  width="100%"
                  height="600"
                  className="border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                {/* Map Overlay Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="text-sm font-medium text-gray-800 mb-1">Heritage Sites</div>
                    <div className="text-xs text-gray-600">Click markers to explore locations</div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="bg-white/90 hover:bg-white text-gray-800 shadow-lg"
                      onClick={() => {
                        const iframe = document.querySelector('iframe') as HTMLIFrameElement;
                        if (iframe) {
                          iframe.src = iframe.src; // Refresh map
                        }
                      }}
                    >
                      <ArrowRight className="w-4 h-4 mr-1" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-orange-100">
                <div className="text-2xl font-bold text-orange-600 mb-1">42</div>
                <div className="text-sm text-gray-600">UNESCO Sites</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-red-100">
                <div className="text-2xl font-bold text-red-600 mb-1">5000+</div>
                <div className="text-sm text-gray-600">Heritage Sites</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-yellow-100">
                <div className="text-2xl font-bold text-yellow-600 mb-1">36</div>
                <div className="text-sm text-gray-600">States & UTs</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-green-100">
                <div className="text-2xl font-bold text-green-600 mb-1">1000+</div>
                <div className="text-sm text-gray-600">Monuments</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* State Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800 flex items-center">
              <MapPin className="mr-2 text-orange-500" />
              {selectedState?.name}
            </DialogTitle>
          </DialogHeader>
          
          {selectedState && (
            <ScrollArea className="max-h-[70vh] pr-6">
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-orange-50 rounded-lg">
                  <div className="text-center">
                    <Calendar className="mx-auto mb-2 text-orange-600" size={20} />
                    <p className="text-sm text-gray-600">Established</p>
                    <p className="font-semibold">{selectedState.established}</p>
                  </div>
                  <div className="text-center">
                    <Building className="mx-auto mb-2 text-orange-600" size={20} />
                    <p className="text-sm text-gray-600">Capital</p>
                    <p className="font-semibold">{selectedState.capital}</p>
                  </div>
                  <div className="text-center">
                    <Ruler className="mx-auto mb-2 text-orange-600" size={20} />
                    <p className="text-sm text-gray-600">Area</p>
                    <p className="font-semibold">{selectedState.area}</p>
                  </div>
                  <div className="text-center">
                    <Users className="mx-auto mb-2 text-orange-600" size={20} />
                    <p className="text-sm text-gray-600">Population</p>
                    <p className="font-semibold">{selectedState.population}</p>
                  </div>
                </div>

                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Info className="mr-2 text-blue-600" />
                      About {selectedState.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{selectedState.description}</p>
                  </CardContent>
                </Card>

                {/* Heritage */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Crown className="mr-2 text-purple-600" />
                      Heritage & History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {selectedState.heritage.map((item, index) => (
                        <Badge key={index} variant="secondary" className="bg-purple-100 text-purple-800">
                          {item}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-gray-700">{selectedState.culture}</p>
                  </CardContent>
                </Card>

                {/* Monuments */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Landmark className="mr-2 text-red-600" />
                      Famous Monuments & Sites
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedState.monuments.map((monument, index) => (
                        <div key={index} className="flex items-center p-2 bg-red-50 rounded">
                          <Landmark className="mr-2 text-red-500" size={16} />
                          <span className="text-sm">{monument}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Festivals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Heart className="mr-2 text-pink-600" />
                      Festivals & Celebrations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedState.festivals.map((festival, index) => (
                        <Badge key={index} variant="outline" className="border-pink-300 text-pink-700">
                          <Heart className="mr-1" size={12} />
                          {festival}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Languages and Famous For */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg">
                        <Globe className="mr-2 text-green-600" />
                        Languages
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedState.languages.map((language, index) => (
                          <Badge key={index} variant="outline" className="border-green-300 text-green-700">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg">
                        <Star className="mr-2 text-yellow-600" />
                        Famous For
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedState.famousFor.map((item, index) => (
                          <Badge key={index} variant="outline" className="border-yellow-300 text-yellow-700">
                            <Star className="mr-1" size={12} />
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default States;
