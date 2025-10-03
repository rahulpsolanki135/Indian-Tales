import { useMemo, useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { QuestService } from "@/services/questService";
import { CollectionService } from "@/services/collectionService";
import { CharacterService } from "@/services/characterService";
import { Quest, Artifact } from "@/types/game";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, 
  Users, 
  Landmark, 
  Heart, 
  Globe, 
  Star,
  Search,
  Compass,
  Eye,
  Share2,
  ExternalLink,
  BookmarkPlus,
  Filter,
  Info,
  Trophy,
  Sparkles,
  Gift,
  Crown,
  Map
} from "lucide-react";

// Custom CSS animations
const styles = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes fade-in-up {
    from { 
      opacity: 0; 
      transform: translateY(30px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  
  @keyframes gradient-x {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
  }
  
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
  }
  
  .animate-gradient-x {
    background-size: 200% 200%;
    animation: gradient-x 3s ease infinite;
  }
  
  .delay-200 { animation-delay: 200ms; }
  .delay-300 { animation-delay: 300ms; }
  .delay-400 { animation-delay: 400ms; }
  .delay-500 { animation-delay: 500ms; }
  .delay-600 { animation-delay: 600ms; }
  .delay-1000 { animation-delay: 1000ms; }
  .delay-2000 { animation-delay: 2000ms; }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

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

type GeoZone = "North" | "South" | "East" | "West" | "Central" | "Northeast" | "Union Territory";

const STATE_ZONES: Record<string, GeoZone> = {
  Gujarat: "West",
  Rajasthan: "North",
  Maharashtra: "West",
  "Tamil Nadu": "South",
  Kerala: "South",
  "West Bengal": "East",
  "Andhra Pradesh": "South",
  "Uttar Pradesh": "North",
  Karnataka: "South",
  "Madhya Pradesh": "Central",
  Odisha: "East",
  Bihar: "East",
  Punjab: "North",
  Haryana: "North",
  Assam: "Northeast",
  Jharkhand: "East",
  Chhattisgarh: "Central",
  "Himachal Pradesh": "North",
  Uttarakhand: "North",
  Goa: "West",
  Tripura: "Northeast",
  Manipur: "Northeast",
  Meghalaya: "Northeast",
  Nagaland: "Northeast",
  "Arunachal Pradesh": "Northeast",
  Mizoram: "Northeast",
  Sikkim: "Northeast",
  Telangana: "South",
  "Delhi (NCT)": "Union Territory",
  Chandigarh: "Union Territory",
  "Puducherry": "Union Territory",
  "Jammu and Kashmir": "Union Territory",
  Ladakh: "Union Territory",
  Lakshadweep: "Union Territory",
  "Andaman and Nicobar Islands": "Union Territory",
  "Dadra and Nagar Haveli and Daman and Diu": "Union Territory"
};

const UNION_TERRITORIES = new Set<string>([
  "Delhi (NCT)",
  "Chandigarh", 
  "Puducherry",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Andaman and Nicobar Islands",
  "Dadra and Nagar Haveli and Daman and Diu"
]);

const ZONE_FILTERS: Array<"All" | GeoZone> = [
  "All",
  "North",
  "South", 
  "East",
  "West",
  "Central",
  "Northeast",
  "Union Territory"
];

// Complete data for all 28 states and 8 union territories
const stateUTInfo: StateInfo[] = [
  {
    name: "Gujarat",
    capital: "Gandhinagar",
    description: "Gujarat, located on India's western coast, is renowned for its rich cultural heritage, vibrant festivals, and architectural marvels.",
    heritage: ["Harappan Civilization sites", "Mughal Architecture", "Jain Temples", "Step Wells (Vavs)"],
    culture: "Gujarat boasts a colorful culture with traditional dance forms like Garba and Dandiya, celebrated during Navratri.",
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
    description: "Rajasthan, the 'Land of Kings', is India's largest state known for its royal palaces, desert landscapes, and vibrant culture.",
    heritage: ["Rajput Architecture", "Mughal Influence", "Desert Culture", "Royal Palaces"],
    culture: "Famous for folk music and dance, colorful attire, and hospitality. The state celebrates its royal heritage through various festivals.",
    monuments: [
      "Amber Fort, Jaipur",
      "Mehrangarh Fort, Jodhpur", 
      "City Palace, Udaipur",
      "Hawa Mahal, Jaipur",
      "Jaisalmer Fort",
      "Chittorgarh Fort"
    ],
    festivals: ["Pushkar Fair", "Desert Festival", "Teej", "Gangaur"],
    languages: ["Hindi", "Rajasthani", "English"],
    famousFor: ["Desert tourism", "Royal heritage", "Handicrafts", "Gems and jewelry", "Folk culture"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "342,239 km²",
    population: "68.5 million"
  },
  {
    name: "Tamil Nadu",
    capital: "Chennai",
    description: "Tamil Nadu, located in southern India, is known for its rich cultural heritage, ancient temples, and classical arts.",
    heritage: ["Dravidian Architecture", "Ancient Temples", "Classical Music", "Dance Forms"],
    culture: "Home to classical Tamil literature, Bharatanatyam dance, Carnatic music, and magnificent temple architecture.",
    monuments: [
      "Brihadeeswarar Temple, Thanjavur",
      "Meenakshi Temple, Madurai",
      "Shore Temple, Mamallapuram",
      "Thousand Pillar Hall, Madurai",
      "Rock Fort Temple, Trichy"
    ],
    festivals: ["Pongal", "Thaipusam", "Navaratri", "Diwali"],
    languages: ["Tamil", "English", "Telugu"],
    famousFor: ["Temple architecture", "Classical arts", "Textiles", "IT industry", "Film industry"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "130,060 km²",
    population: "72.1 million"
  },
  {
    name: "Kerala",
    capital: "Thiruvananthapuram",
    description: "Kerala, 'God's Own Country', is famous for its backwaters, spice plantations, and unique cultural traditions.",
    heritage: ["Backwater Culture", "Spice Trade History", "Colonial Architecture", "Traditional Arts"],
    culture: "Known for Kathakali, Kalaripayattu, Ayurveda, and high literacy rates. Famous for boat races and temple festivals.",
    monuments: [
      "Padmanabhaswamy Temple",
      "Mattancherry Palace",
      "Bekal Fort",
      "St. Francis Church, Kochi",
      "Sree Padmanabhaswamy Temple"
    ],
    festivals: ["Onam", "Vishu", "Thrissur Pooram", "Theyyam"],
    languages: ["Malayalam", "English", "Tamil"],
    famousFor: ["Backwaters", "Spices", "Ayurveda", "Houseboats", "Coconuts"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "38,852 km²",
    population: "33.4 million"
  },
  {
    name: "Delhi (NCT)",
    capital: "New Delhi",
    description: "Delhi, the National Capital Territory, is India's capital and a major cultural and political center.",
    heritage: ["Mughal Architecture", "British Colonial", "Ancient History", "Modern India"],
    culture: "A melting pot of cultures with diverse communities, languages, and traditions from across India.",
    monuments: [
      "Red Fort",
      "Qutub Minar",
      "India Gate",
      "Humayun's Tomb",
      "Lotus Temple",
      "Akshardham Temple"
    ],
    festivals: ["Diwali", "Dussehra", "Holi", "Eid", "Christmas"],
    languages: ["Hindi", "English", "Punjabi", "Urdu"],
    famousFor: ["Political center", "Historical monuments", "Street food", "Markets", "Education"],
    image: "/api/placeholder/600/400",
    established: "1991",
    area: "1,484 km²",
    population: "32.9 million"
  },
  {
    name: "Maharashtra",
    capital: "Mumbai",
    description: "Maharashtra is India's second-most populous state and a major economic powerhouse, home to Bollywood and rich historical heritage.",
    heritage: ["Maratha Empire", "Buddhist Caves", "Colonial Architecture", "Industrial Heritage"],
    culture: "Known for its progressive outlook, film industry, and diverse cultural festivals. Rich tradition of arts and literature.",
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
    name: "West Bengal",
    capital: "Kolkata",
    description: "West Bengal is known for its intellectual heritage, cultural richness, and artistic traditions. Kolkata was the former capital of British India.",
    heritage: ["British Colonial Heritage", "Bengali Renaissance", "Mughal Architecture", "Terracotta Temples"],
    culture: "Rich in literature, music, cinema, and arts. Known for Durga Puja celebrations and intellectual discourse.",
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
  {
    name: "Andhra Pradesh",
    capital: "Amaravati",
    description: "Andhra Pradesh is known for its rich cultural heritage, Buddhist sites, and spice trade history.",
    heritage: ["Buddhist Heritage", "Vijayanagara Empire", "Mughal Influence", "Coastal Culture"],
    culture: "Rich in classical dance (Kuchipudi), music, and literature. Known for its elaborate temple festivals.",
    monuments: [
      "Tirumala Venkateswara Temple",
      "Amaravati Stupa",
      "Belum Caves",
      "Lepakshi Temple",
      "Araku Valley",
      "Borra Caves"
    ],
    festivals: ["Ugadi", "Brahmotsavam", "Sankranti", "Dussehra"],
    languages: ["Telugu", "English", "Hindi"],
    famousFor: ["Spices", "Pearls", "Handloom", "IT industry", "Aquaculture"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "162,968 km²",
    population: "49.4 million"
  },
  {
    name: "Uttar Pradesh",
    capital: "Lucknow",
    description: "Uttar Pradesh is India's most populous state, home to the iconic Taj Mahal and rich Mughal heritage.",
    heritage: ["Mughal Architecture", "Ancient Kingdoms", "British Colonial", "Religious Heritage"],
    culture: "Diverse cultural heritage with influences from Hindu, Muslim, and British traditions.",
    monuments: [
      "Taj Mahal, Agra (UNESCO)",
      "Agra Fort (UNESCO)",
      "Fatehpur Sikri (UNESCO)",
      "Varanasi Ghats",
      "Sarnath",
      "Lucknow Residency"
    ],
    festivals: ["Diwali", "Holi", "Dussehra", "Eid", "Kumbh Mela"],
    languages: ["Hindi", "Urdu", "English"],
    famousFor: ["Historical monuments", "Handicrafts", "Agriculture", "Tourism", "Textiles"],
    image: "/api/placeholder/600/400",
    established: "1947",
    area: "240,928 km²",
    population: "199.8 million"
  },
  {
    name: "Karnataka",
    capital: "Bangalore",
    description: "Karnataka is the IT capital of India with rich historical heritage and diverse landscapes.",
    heritage: ["Vijayanagara Empire", "Hoysala Architecture", "Mysore Kingdom", "Deccan Sultanates"],
    culture: "Known for classical music, dance, and literature. Rich tradition of arts and crafts.",
    monuments: [
      "Hampi (UNESCO World Heritage Site)",
      "Mysore Palace",
      "Belur and Halebidu Temples",
      "Gol Gumbaz, Bijapur",
      "Badami Cave Temples",
      "Pattadakal (UNESCO)"
    ],
    festivals: ["Mysore Dasara", "Ugadi", "Karaga", "Hampi Festival"],
    languages: ["Kannada", "English", "Hindi"],
    famousFor: ["IT industry", "Silk", "Sandalwood", "Coffee", "Aerospace"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "191,791 km²",
    population: "61.1 million"
  },
  {
    name: "Madhya Pradesh",
    capital: "Bhopal",
    description: "Madhya Pradesh, the 'Heart of India', is known for its rich cultural heritage and wildlife sanctuaries.",
    heritage: ["Central Indian Kingdoms", "Buddhist Heritage", "Mughal Architecture", "Tribal Culture"],
    culture: "Diverse cultural traditions with influences from various dynasties and tribal communities.",
    monuments: [
      "Khajuraho Temples (UNESCO)",
      "Sanchi Stupa (UNESCO)",
      "Gwalior Fort",
      "Orchha Palaces",
      "Bhimbetka Rock Shelters (UNESCO)",
      "Mandu Monuments"
    ],
    festivals: ["Navratri", "Diwali", "Dussehra", "Holi", "Lok Rang Festival"],
    languages: ["Hindi", "English"],
    famousFor: ["Temples", "Wildlife", "Handicrafts", "Minerals", "Tourism"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "308,252 km²",
    population: "72.6 million"
  },
  {
    name: "Odisha",
    capital: "Bhubaneswar",
    description: "Odisha is known for its ancient temples, classical dance heritage, and coastal beauty.",
    heritage: ["Kalinga Empire", "Temple Architecture", "Buddhist Heritage", "Maritime Trade"],
    culture: "Rich in classical dance (Odissi), music, and traditional arts. Known for elaborate temple festivals.",
    monuments: [
      "Konark Sun Temple (UNESCO)",
      "Jagannath Temple, Puri",
      "Lingaraj Temple",
      "Udayagiri and Khandagiri Caves",
      "Chilika Lake",
      "Dhauli Peace Pagoda"
    ],
    festivals: ["Jagannath Rath Yatra", "Durga Puja", "Kali Puja", "Poila Boishakh"],
    languages: ["Odia", "Hindi", "English"],
    famousFor: ["Temples", "Handicrafts", "Classical dance", "Textiles", "Silver filigree"],
    image: "/api/placeholder/600/400",
    established: "1936",
    area: "155,707 km²",
    population: "42.0 million"
  },
  {
    name: "Bihar",
    capital: "Patna",
    description: "Bihar is the land of Buddha and ancient universities, with rich historical and spiritual heritage.",
    heritage: ["Buddhist Heritage", "Mauryan Empire", "Gupta Period", "Ancient Universities"],
    culture: "Ancient seat of learning and spirituality. Rich tradition of folk music and art.",
    monuments: [
      "Nalanda University (UNESCO)",
      "Bodh Gaya (UNESCO)",
      "Vikramshila University",
      "Rajgir",
      "Vaishali",
      "Patna Sahib Gurudwara"
    ],
    festivals: ["Chhath Puja", "Diwali", "Dussehra", "Holi", "Buddha Purnima"],
    languages: ["Hindi", "Bhojpuri", "Maithili"],
    famousFor: ["Buddhism", "Ancient history", "Literature", "Folk culture", "Agriculture"],
    image: "/api/placeholder/600/400",
    established: "1947",
    area: "94,163 km²",
    population: "104.1 million"
  },
  {
    name: "Punjab",
    capital: "Chandigarh",
    description: "Punjab is the land of five rivers and Sikh heritage, known for its vibrant culture and agriculture.",
    heritage: ["Sikh Heritage", "Mughal Influence", "British Colonial", "Agricultural Traditions"],
    culture: "Known for Bhangra, Punjabi music, and vibrant festivals. Rich tradition of martial arts and spirituality.",
    monuments: [
      "Golden Temple, Amritsar",
      "Jallianwala Bagh",
      "Anandpur Sahib",
      "Wagah Border",
      "Qila Mubarak, Patiala",
      "Sheesh Mahal, Patiala"
    ],
    festivals: ["Baisakhi", "Diwali", "Hola Mohalla", "Karva Chauth", "Lohri"],
    languages: ["Punjabi", "Hindi", "English"],
    famousFor: ["Agriculture", "Golden Temple", "Bhangra", "Sports", "Food"],
    image: "/api/placeholder/600/400",
    established: "1966",
    area: "50,362 km²",
    population: "27.7 million"
  },
  {
    name: "Haryana",
    capital: "Chandigarh",
    description: "Haryana is known as the agricultural hub with rich folklore and sporting achievements.",
    heritage: ["Indus Valley Civilization", "Kurukshetra Heritage", "Mughal Period", "Rural Traditions"],
    culture: "Rich in folk traditions, music, and dance. Known for its contribution to sports and agriculture.",
    monuments: [
      "Kurukshetra",
      "Panipat Battlefield",
      "Surajkund",
      "Brahma Sarovar",
      "Red Fort, Farrukhnagar",
      "Sheikh Chilli's Tomb"
    ],
    festivals: ["Teej", "Karva Chauth", "Baisakhi", "Diwali", "Holi"],
    languages: ["Hindi", "Haryanvi", "Punjabi"],
    famousFor: ["Agriculture", "Sports", "Dairy farming", "Automobiles", "Textiles"],
    image: "/api/placeholder/600/400",
    established: "1966",
    area: "44,212 km²",
    population: "25.4 million"
  },
  {
    name: "Assam",
    capital: "Dispur",
    description: "Assam is known for its tea gardens, rich biodiversity, and unique Ahom heritage.",
    heritage: ["Ahom Kingdom", "Tribal Culture", "Colonial Tea Heritage", "Vaishnavite Traditions"],
    culture: "Rich in traditional dance (Bihu), music, and handloom. Known for its diverse tribal communities.",
    monuments: [
      "Kamakhya Temple",
      "Sivasagar Monuments",
      "Majuli Island",
      "Kaziranga National Park (UNESCO)",
      "Manas National Park (UNESCO)",
      "Rang Ghar"
    ],
    festivals: ["Bihu", "Durga Puja", "Kali Puja", "Poila Boishakh", "Ambubachi Mela"],
    languages: ["Assamese", "Bengali", "Hindi"],
    famousFor: ["Tea", "Silk", "Oil", "Handicrafts", "Wildlife"],
    image: "/api/placeholder/600/400",
    established: "1947",
    area: "78,438 km²",
    population: "31.2 million"
  },
  {
    name: "Jharkhand",
    capital: "Ranchi",
    description: "Jharkhand is the land of forests and minerals, rich in tribal culture and natural resources.",
    heritage: ["Tribal Heritage", "Mining History", "Folk Traditions", "Ancient Settlements"],
    culture: "Rich tribal culture with diverse communities, folk music, and traditional crafts.",
    monuments: [
      "Deoghar Temple",
      "Parasnath Hill",
      "Netarhat",
      "Betla National Park",
      "Hundru Falls",
      "Jagannath Temple, Ranchi"
    ],
    festivals: ["Sarhul", "Karma", "Durga Puja", "Diwali", "Poila Boishakh"],
    languages: ["Hindi", "Santali", "Bengali"],
    famousFor: ["Minerals", "Forests", "Tribal culture", "Steel industry", "Coal"],
    image: "/api/placeholder/600/400",
    established: "2000",
    area: "79,716 km²",
    population: "33.0 million"
  },
  {
    name: "Chhattisgarh",
    capital: "Raipur",
    description: "Chhattisgarh is rich in tribal culture, natural resources, and ancient heritage.",
    heritage: ["Tribal Heritage", "Kalchuri Dynasty", "Ancient Temples", "Folk Traditions"],
    culture: "Predominantly tribal culture with rich traditions in music, dance, and handicrafts.",
    monuments: [
      "Chitrakote Falls",
      "Bhoramdeo Temple",
      "Sirpur Archaeological Site",
      "Ratanpur",
      "Malhar",
      "Champaran"
    ],
    festivals: ["Bastar Dussehra", "Hareli", "Pola", "Navakhai", "Diwali"],
    languages: ["Hindi", "Chhattisgarhi"],
    famousFor: ["Minerals", "Steel", "Power generation", "Forests", "Tribal art"],
    image: "/api/placeholder/600/400",
    established: "2000",
    area: "135,192 km²",
    population: "25.5 million"
  },
  {
    name: "Himachal Pradesh",
    capital: "Shimla",
    description: "Himachal Pradesh is a hill station paradise known for its mountain culture and scenic beauty.",
    heritage: ["Hill Kingdoms", "British Colonial", "Tibetan Buddhism", "Mountain Culture"],
    culture: "Mountain culture with influences from Tibetan Buddhism and Hindu traditions.",
    monuments: [
      "Shimla Ridge",
      "Key Monastery",
      "Hadimba Temple, Manali",
      "Tashiding Monastery",
      "Kangra Fort",
      "Chamba Temples"
    ],
    festivals: ["Dussehra", "Diwali", "Losar", "Minjar Fair", "Ice Skating Carnival"],
    languages: ["Hindi", "Pahari"],
    famousFor: ["Tourism", "Apples", "Adventure sports", "Hill stations", "Handicrafts"],
    image: "/api/placeholder/600/400",
    established: "1971",
    area: "55,673 km²",
    population: "6.9 million"
  },
  {
    name: "Uttarakhand",
    capital: "Dehradun",
    description: "Uttarakhand is the 'Land of Gods' with Himalayan heritage and major pilgrimage sites.",
    heritage: ["Himalayan Culture", "Hindu Pilgrimage", "British Hill Stations", "Ancient Temples"],
    culture: "Mountain culture with deep spiritual significance and rich traditions of pilgrimage.",
    monuments: [
      "Kedarnath Temple",
      "Badrinath Temple",
      "Haridwar Ghats",
      "Rishikesh",
      "Valley of Flowers (UNESCO)",
      "Nanda Devi National Park (UNESCO)"
    ],
    festivals: ["Nanda Devi Fair", "Kumbh Mela", "Diwali", "Holi", "Makar Sankranti"],
    languages: ["Hindi", "Garhwali", "Kumaoni"],
    famousFor: ["Pilgrimage", "Adventure sports", "Yoga", "Tourism", "Hydropower"],
    image: "/api/placeholder/600/400",
    established: "2000",
    area: "53,483 km²",
    population: "10.1 million"
  },
  {
    name: "Goa",
    capital: "Panaji",
    description: "Goa is famous for its beaches, Portuguese heritage, and vibrant coastal culture.",
    heritage: ["Portuguese Colonial", "Konkani Culture", "Maritime Heritage", "Church Architecture"],
    culture: "Unique blend of Indian and Portuguese cultures with vibrant beach lifestyle.",
    monuments: [
      "Basilica of Bom Jesus (UNESCO)",
      "Churches of Old Goa (UNESCO)",
      "Fort Aguada",
      "Chapora Fort",
      "Shantadurga Temple",
      "Mangeshi Temple"
    ],
    festivals: ["Carnival", "Shigmo", "Ganesh Chaturthi", "Christmas", "Diwali"],
    languages: ["Konkani", "Portuguese", "Hindi", "English"],
    famousFor: ["Beaches", "Tourism", "Cashew", "Seafood", "Nightlife"],
    image: "/api/placeholder/600/400",
    established: "1987",
    area: "3,702 km²",
    population: "1.5 million"
  },
  {
    name: "Arunachal Pradesh",
    capital: "Itanagar",
    description: "Arunachal Pradesh is the 'Land of Rising Sun' with diverse tribal cultures and pristine landscapes.",
    heritage: ["Tribal Diversity", "Tibetan Buddhism", "Indigenous Traditions", "Himalayan Culture"],
    culture: "Home to numerous tribal communities, each with unique traditions and festivals.",
    monuments: [
      "Tawang Monastery",
      "Ita Fort",
      "Bomdila Monastery",
      "Namdapha National Park",
      "Sela Pass",
      "Ziro Valley"
    ],
    festivals: ["Losar", "Solung", "Mopin", "Dree", "Boori Boot"],
    languages: ["Hindi", "English", "Tribal languages"],
    famousFor: ["Tribal culture", "Buddhist monasteries", "Natural beauty", "Handicrafts", "Agriculture"],
    image: "/api/placeholder/600/400",
    established: "1987",
    area: "83,743 km²",
    population: "1.4 million"
  },
  {
    name: "Manipur",
    capital: "Imphal",
    description: "Manipur is the 'Land of Jewels' known for its classical dance, martial arts, and scenic beauty.",
    heritage: ["Meitei Culture", "Martial Arts Tradition", "Classical Dance", "Polo Heritage"],
    culture: "Rich in classical dance (Manipuri), martial arts (Thang-ta), and traditional crafts.",
    monuments: [
      "Kangla Palace",
      "Shree Govindajee Temple",
      "Khonghampat Orchidarium",
      "Loktak Lake",
      "Keibul Lamjao National Park",
      "Ima Keithel (Women's Market)"
    ],
    festivals: ["Lai Haraoba", "Yaoshang", "Cheiraoba", "Kang", "Ningol Chakouba"],
    languages: ["Manipuri", "English"],
    famousFor: ["Classical dance", "Martial arts", "Handloom", "Polo", "Natural beauty"],
    image: "/api/placeholder/600/400",
    established: "1972",
    area: "22,327 km²",
    population: "2.9 million"
  },
  {
    name: "Meghalaya",
    capital: "Shillong",
    description: "Meghalaya is the 'Abode of Clouds' known for its matrilineal society and living root bridges.",
    heritage: ["Matrilineal Traditions", "Khasi Culture", "Living Root Bridges", "Colonial Influence"],
    culture: "Unique matrilineal society with rich tribal traditions and music culture.",
    monuments: [
      "Living Root Bridges",
      "Elephant Falls",
      "Umiam Lake",
      "Mawlynnong Village",
      "Nohkalikai Falls",
      "Sacred Forest of Mawphlang"
    ],
    festivals: ["Shad Suk Mynsiem", "Wangala", "Behdienkhlam", "Ka Pomblang Nongkrem", "Christmas"],
    languages: ["Khasi", "Garo", "English"],
    famousFor: ["Living root bridges", "Wettest place on Earth", "Music", "Matrilineal society", "Tourism"],
    image: "/api/placeholder/600/400",
    established: "1972",
    area: "22,429 km²",
    population: "3.0 million"
  },
  {
    name: "Mizoram",
    capital: "Aizawl",
    description: "Mizoram is the 'Land of Blue Mountains' known for its peaceful communities and bamboo culture.",
    heritage: ["Mizo Tribal Culture", "Bamboo Traditions", "Folk Heritage", "Christian Influence"],
    culture: "Predominantly Christian tribal society with rich traditions in music and dance.",
    monuments: [
      "Mizoram State Museum",
      "Solomon's Temple",
      "Vantawng Falls",
      "Phawngpui National Park",
      "Tamdil Lake",
      "Champhai"
    ],
    festivals: ["Chapchar Kut", "Mim Kut", "Pawl Kut", "Christmas", "Thalfavang Kut"],
    languages: ["Mizo", "English"],
    famousFor: ["Bamboo crafts", "Handloom", "Highest literacy", "Peaceful society", "Natural beauty"],
    image: "/api/placeholder/600/400",
    established: "1987",
    area: "21,081 km²",
    population: "1.1 million"
  },
  {
    name: "Nagaland",
    capital: "Kohima",
    description: "Nagaland is the 'Land of Festivals' known for its warrior tribes and rich cultural heritage.",
    heritage: ["Naga Tribal Culture", "Warrior Traditions", "Headhunting History", "Folk Heritage"],
    culture: "Rich tribal culture with numerous festivals, traditional crafts, and warrior heritage.",
    monuments: [
      "Kohima War Cemetery",
      "Nagaland State Museum",
      "Dzukou Valley",
      "Japfu Peak",
      "Mon District",
      "Tuophema Village"
    ],
    festivals: ["Hornbill Festival", "Aoling", "Sekrenyi", "Moatsu", "Tokhu Emong"],
    languages: ["English", "Nagamese"],
    famousFor: ["Tribal festivals", "Handicrafts", "Natural beauty", "Warrior culture", "Hornbill Festival"],
    image: "/api/placeholder/600/400",
    established: "1963",
    area: "16,579 km²",
    population: "2.0 million"
  },
  {
    name: "Sikkim",
    capital: "Gangtok",
    description: "Sikkim is a Himalayan state known for its Buddhist culture, monasteries, and mountain landscapes.",
    heritage: ["Buddhist Heritage", "Lepcha Culture", "Tibetan Influence", "Mountain Kingdoms"],
    culture: "Predominantly Buddhist culture with influences from Tibetan and Nepali traditions.",
    monuments: [
      "Rumtek Monastery",
      "Pemayangtse Monastery",
      "Nathu La Pass",
      "Tsomgo Lake",
      "Khangchendzonga National Park (UNESCO)",
      "Yuksom"
    ],
    festivals: ["Losar", "Buddha Purnima", "Drupka Teshi", "Diwali", "Dashain"],
    languages: ["Nepali", "Bhutia", "Lepcha", "English"],
    famousFor: ["Buddhism", "Organic farming", "Tourism", "Monasteries", "Cardamom"],
    image: "/api/placeholder/600/400",
    established: "1975",
    area: "7,096 km²",
    population: "0.6 million"
  },
  {
    name: "Telangana",
    capital: "Hyderabad",
    description: "Telangana is known for its IT industry, Nizami heritage, and rich cultural traditions.",
    heritage: ["Kakatiya Dynasty", "Qutb Shahi Heritage", "Nizami Culture", "Deccan Sultanates"],
    culture: "Rich Deccan culture with influences from Telugu and Urdu traditions.",
    monuments: [
      "Charminar",
      "Golconda Fort",
      "Ramoji Film City",
      "Thousand Pillar Temple, Warangal",
      "Qutb Shahi Tombs",
      "Salar Jung Museum"
    ],
    festivals: ["Bonalu", "Bathukamma", "Ugadi", "Diwali", "Eid"],
    languages: ["Telugu", "Urdu", "Hindi", "English"],
    famousFor: ["IT industry", "Pearls", "Biryani", "Pharmaceuticals", "Biotechnology"],
    image: "/api/placeholder/600/400",
    established: "2014",
    area: "112,077 km²",
    population: "35.0 million"
  },
  {
    name: "Tripura",
    capital: "Agartala",
    description: "Tripura is known for its diverse tribal culture, bamboo crafts, and historical palaces.",
    heritage: ["Tripuri Kingdom", "Tribal Diversity", "Manikya Dynasty", "Folk Traditions"],
    culture: "Rich tribal culture with influences from Bengali and indigenous traditions.",
    monuments: [
      "Ujjayanta Palace",
      "Neermahal Palace",
      "Tripura Sundari Temple",
      "Unakoti",
      "Sepahijala Wildlife Sanctuary",
      "Pilak Archaeological Site"
    ],
    festivals: ["Garia Puja", "Ker Puja", "Durga Puja", "Kali Puja", "Poila Boishakh"],
    languages: ["Bengali", "Kokborok", "Hindi"],
    famousFor: ["Bamboo crafts", "Handloom", "Natural rubber", "Tea", "Pineapple"],
    image: "/api/placeholder/600/400",
    established: "1972",
    area: "10,486 km²",
    population: "3.7 million"
  },
  // Union Territories
  {
    name: "Chandigarh",
    capital: "Chandigarh",
    description: "Chandigarh is a planned city known for its modern architecture and urban planning.",
    heritage: ["Modern Architecture", "Planned City", "Le Corbusier Design", "Urban Planning"],
    culture: "Modern urban culture with influences from both Punjab and Haryana.",
    monuments: [
      "Rock Garden",
      "Sukhna Lake",
      "Capitol Complex",
      "Rose Garden",
      "Pinjore Gardens",
      "Government Museum"
    ],
    festivals: ["Rose Festival", "Teej", "Baisakhi", "Diwali", "Holi"],
    languages: ["Hindi", "Punjabi", "English"],
    famousFor: ["Modern architecture", "Urban planning", "Gardens", "Quality of life", "Education"],
    image: "/api/placeholder/600/400",
    established: "1966",
    area: "114 km²",
    population: "1.1 million"
  },
  {
    name: "Puducherry",
    capital: "Puducherry",
    description: "Puducherry is a former French colony known for its unique blend of Indian and French cultures.",
    heritage: ["French Colonial", "Tamil Culture", "Spiritual Heritage", "Maritime History"],
    culture: "Unique fusion of French colonial heritage with Tamil traditions.",
    monuments: [
      "French Quarter",
      "Auroville",
      "Sri Aurobindo Ashram",
      "Promenade Beach",
      "Sacred Heart Basilica",
      "Raj Nivas"
    ],
    festivals: ["French Festival", "Pongal", "Diwali", "Christmas", "Bastille Day"],
    languages: ["Tamil", "French", "English"],
    famousFor: ["French architecture", "Spiritual tourism", "Beaches", "Auroville", "Heritage buildings"],
    image: "/api/placeholder/600/400",
    established: "1963",
    area: "492 km²",
    population: "1.2 million"
  },
  {
    name: "Jammu and Kashmir",
    capital: "Srinagar/Jammu",
    description: "Jammu and Kashmir is 'Paradise on Earth' known for its natural beauty and diverse culture.",
    heritage: ["Kashmir Heritage", "Buddhist Monasteries", "Mughal Gardens", "Sufi Traditions"],
    culture: "Diverse culture with Hindu, Muslim, and Buddhist influences.",
    monuments: [
      "Dal Lake and Houseboats",
      "Mughal Gardens, Srinagar",
      "Vaishno Devi Temple",
      "Amarnath Cave",
      "Leh Palace",
      "Hemis Monastery"
    ],
    festivals: ["Amarnath Yatra", "Baisakhi", "Eid", "Diwali", "Ladakh Festival"],
    languages: ["Kashmiri", "Dogri", "Ladakhi", "Urdu", "Hindi"],
    famousFor: ["Natural beauty", "Handicrafts", "Saffron", "Tourism", "Apple cultivation"],
    image: "/api/placeholder/600/400",
    established: "2019",
    area: "55,673 km²",
    population: "12.5 million"
  },
  {
    name: "Ladakh",
    capital: "Leh",
    description: "Ladakh is the 'Land of High Passes' known for its Buddhist culture and adventure tourism.",
    heritage: ["Tibetan Buddhism", "Ladakhi Culture", "Ancient Trade Routes", "Mountain Heritage"],
    culture: "Predominantly Buddhist culture with Tibetan influences and mountain traditions.",
    monuments: [
      "Leh Palace",
      "Thiksey Monastery",
      "Hemis Monastery",
      "Pangong Tso Lake",
      "Nubra Valley",
      "Magnetic Hill"
    ],
    festivals: ["Hemis Festival", "Losar", "Ladakh Festival", "Sindhu Darshan", "Dosmoche"],
    languages: ["Ladakhi", "Hindi", "English"],
    famousFor: ["Adventure tourism", "Buddhist monasteries", "High altitude lakes", "Mountain biking", "Trekking"],
    image: "/api/placeholder/600/400",
    established: "2019",
    area: "59,146 km²",
    population: "0.3 million"
  },
  {
    name: "Lakshadweep",
    capital: "Kavaratti",
    description: "Lakshadweep is a group of coral islands known for its pristine beaches and marine life.",
    heritage: ["Maritime Culture", "Coconut Traditions", "Islamic Heritage", "Coral Reef Ecosystem"],
    culture: "Island culture with influences from Kerala and Arab traditions.",
    monuments: [
      "Agatti Island",
      "Bangaram Island",
      "Kavaratti Island",
      "Minicoy Island",
      "Marine Aquarium",
      "Ujra Mosque"
    ],
    festivals: ["Eid", "Milad-un-Nabi", "Muharram", "Coconut Festival"],
    languages: ["Malayalam", "Mahl", "English"],
    famousFor: ["Coral reefs", "Water sports", "Coconut cultivation", "Marine biodiversity", "Beaches"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "32 km²",
    population: "0.06 million"
  },
  {
    name: "Andaman and Nicobar Islands",
    capital: "Port Blair",
    description: "Andaman and Nicobar Islands are tropical paradise known for pristine beaches and tribal culture.",
    heritage: ["Tribal Heritage", "Colonial History", "Maritime Heritage", "Freedom Struggle"],
    culture: "Diverse island culture with indigenous tribes and settler communities.",
    monuments: [
      "Cellular Jail",
      "Ross Island",
      "Radhanagar Beach",
      "Mahatma Gandhi Marine National Park",
      "Anthropological Museum",
      "Samudrika Naval Marine Museum"
    ],
    festivals: ["Island Tourism Festival", "Beach Festival", "Subhash Mela", "Vivekananda Mela"],
    languages: ["Hindi", "Bengali", "Tamil", "Telugu"],
    famousFor: ["Beaches", "Marine life", "Water sports", "Tribal culture", "Cellular Jail"],
    image: "/api/placeholder/600/400",
    established: "1956",
    area: "8,249 km²",
    population: "0.4 million"
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    capital: "Daman",
    description: "This union territory combines coastal beauty with Portuguese colonial heritage.",
    heritage: ["Portuguese Colonial", "Coastal Culture", "Tribal Heritage", "Maritime History"],
    culture: "Blend of tribal, Gujarati, and Portuguese influences in coastal setting.",
    monuments: [
      "Diu Fort",
      "St. Paul's Church, Diu",
      "Daman Fort",
      "Jampore Beach",
      "Nagoa Beach",
      "Tribal Cultural Museum"
    ],
    festivals: ["Christmas", "Diwali", "Holi", "Navratri", "Feast of Diu"],
    languages: ["Gujarati", "Hindi", "Portuguese", "English"],
    famousFor: ["Beaches", "Portuguese architecture", "Liquor industry", "Tourism", "Fishing"],
    image: "/api/placeholder/600/400",
    established: "2020",
    area: "603 km²",
    population: "0.6 million"
  }
];

type EnhancedStateInfo = StateInfo & {
  zone: GeoZone;
  type: "State" | "Union Territory";
};

const States = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedZone, setSelectedZone] = useState<"All" | GeoZone>("All");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<EnhancedStateInfo | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Game state
  const [availableQuests, setAvailableQuests] = useState<Quest[]>([]);
  const [userLevel, setUserLevel] = useState(1);
  const [collectedArtifacts, setCollectedArtifacts] = useState<Artifact[]>([]);
  const [unlockedAvatars, setUnlockedAvatars] = useState<string[]>([]);
  const [showQuestDialog, setShowQuestDialog] = useState(false);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [exploredStates, setExploredStates] = useState<string[]>([]);
  const userId = "current-user"; // In real app, get from auth

  useEffect(() => {
    loadGameData();
  }, []);

  const loadGameData = async () => {
    try {
      const [quests, profile, collection] = await Promise.all([
        QuestService.getAvailableQuests(userId),
        CharacterService.getCharacterProfile(userId),
        CollectionService.getUserCollection(userId)
      ]);
      
      setAvailableQuests(quests.filter(q => q.type === 'state_explorer'));
      setUserLevel(profile.level);
      setCollectedArtifacts(collection.artifacts);
      setUnlockedAvatars(profile.equippedItems.map(item => item.region));
      
      // Mock explored states from localStorage
      const explored = localStorage.getItem('explored-states');
      if (explored) {
        setExploredStates(JSON.parse(explored));
      }
    } catch (error) {
      console.error('Failed to load game data:', error);
    }
  };

  // Enhance state data with zone and type information
  const enhancedStates: EnhancedStateInfo[] = useMemo(() => {
    return stateUTInfo.map(state => ({
      ...state,
      zone: STATE_ZONES[state.name] || "Central",
      type: UNION_TERRITORIES.has(state.name) ? "Union Territory" : "State"
    }));
  }, []);

  // Filter states based on search and zone
  const filteredStates = useMemo(() => {
    return enhancedStates.filter(state => {
      const matchesSearch = !searchTerm || 
        state.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.capital.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.famousFor.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesZone = selectedZone === "All" || state.zone === selectedZone;
      
      return matchesSearch && matchesZone;
    });
  }, [enhancedStates, searchTerm, selectedZone]);

  // Calculate analytics
  const stateAnalytics = useMemo(() => {
    const statesCount = enhancedStates.filter(s => s.type === "State").length;
    const utCount = enhancedStates.filter(s => s.type === "Union Territory").length;
    const languagesCount = new Set(enhancedStates.flatMap(s => s.languages)).size;
    const monumentCount = enhancedStates.reduce((acc, s) => acc + s.monuments.length, 0);
    
    return { statesCount, utCount, languagesCount, monumentCount };
  }, [enhancedStates]);

  const handleStateClick = (state: EnhancedStateInfo) => {
    setSelectedState(state);
    setIsDialogOpen(true);
    toast({
      title: `Exploring ${state.name}`,
      description: `Discover the rich heritage and culture of ${state.name}.`,
    });
  };

  const toggleFavorite = (stateName: string) => {
    setFavorites(prev => 
      prev.includes(stateName) 
        ? prev.filter(name => name !== stateName)
        : [...prev, stateName]
    );
  };

  // Game functions
  const exploreState = async (state: EnhancedStateInfo) => {
    // Award XP for exploration
    await CharacterService.awardXP(userId, 60, 'languages');
    
    // Mark state as explored
    const newExploredStates = [...exploredStates, state.name];
    setExploredStates(newExploredStates);
    localStorage.setItem('explored-states', JSON.stringify(newExploredStates));
    
    // Check for quest progress
    const activeQuests = await QuestService.getActiveQuests(userId);
    for (const quest of activeQuests) {
      if (quest.requirements && quest.requirements.some(req => 
        req.includes('explore') && req.includes(state.name)
      )) {
        await QuestService.updateQuestProgress(userId, quest.id, quest.progress + 40);
      }
    }

    toast({
      title: "State Explored! 🗺️",
      description: `You've explored ${state.name}! +60 XP earned.`,
    });

    // Open state details
    setSelectedState(state);
    setIsDialogOpen(true);
  };

  const unlockRegionalAvatar = async (state: EnhancedStateInfo) => {
    try {
      const isUnlocked = !unlockedAvatars.includes(state.name);
      
      if (isUnlocked && userLevel >= 5) {
        // Mock avatar unlock - in real app, update character service
        setUnlockedAvatars(prev => [...prev, state.name]);
        
        await CharacterService.awardXP(userId, 100, 'arts');
        
        toast({
          title: "Regional Avatar Unlocked! 👑",
          description: `You've unlocked the ${state.name} regional avatar! +100 XP earned.`,
        });
      } else if (!isUnlocked) {
        toast({
          title: "Avatar Already Unlocked",
          description: `You already have the ${state.name} regional avatar.`,
        });
      } else {
        toast({
          title: "Avatar Locked",
          description: `Reach level 5 to unlock the ${state.name} regional avatar.`,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Avatar Unlock Failed",
        description: "Failed to unlock regional avatar. Please try again.",
        variant: "destructive"
      });
    }
  };

  const collectStateArtifact = async (state: EnhancedStateInfo) => {
    try {
      // Mock artifact from state monuments
      const artifact = state.monuments[0];
      if (!artifact) return;

      const isCollected = await CollectionService.addArtifact(userId, {
        name: artifact,
        period: "Historical",
        origin: state.name,
        description: `Historic artifact from ${state.name}`,
        image: state.image || "/api/placeholder/300/200",
        rarity: 'common' as const
      });

      if (isCollected) {
        await loadGameData(); // Refresh game data
        toast({
          title: "Artifact Collected! 🏺",
          description: `You've collected a ${artifact} artifact from ${state.name}! +80 XP earned.`,
        });

        // Award XP for collecting artifact
        await CharacterService.awardXP(userId, 80, 'architecture');
      } else {
        toast({
          title: "Artifact Already Collected",
          description: `You already have this artifact from ${state.name}.`,
        });
      }
    } catch (error) {
      toast({
        title: "Collection Failed",
        description: "Failed to collect state artifact. Please try again.",
        variant: "destructive"
      });
    }
  };

  const startStateQuest = async (state: EnhancedStateInfo) => {
    try {
      // Find relevant quest for this state
      const stateQuest = availableQuests.find(q => 
        q.title.toLowerCase().includes(state.name.toLowerCase()) ||
        q.description.toLowerCase().includes(state.name.toLowerCase()) ||
        q.location?.toLowerCase().includes(state.name.toLowerCase())
      ) || availableQuests.find(q => q.type === 'state_explorer');

      if (stateQuest) {
        const started = await QuestService.startQuest(userId, stateQuest.id);
        if (started) {
          setActiveQuest(stateQuest);
          setShowQuestDialog(true);
          toast({
            title: "State Explorer Quest Started! 🗺️",
            description: `You've started the "${stateQuest.title}" quest!`,
          });
        }
      } else {
        toast({
          title: "No State Quests Available",
          description: "Complete other quests to unlock more state explorer adventures!",
        });
      }
    } catch (error) {
      toast({
        title: "Quest Failed",
        description: "Failed to start state quest. Please try again.",
        variant: "destructive"
      });
    }
  };

  const isStateExplored = (stateName: string) => {
    return exploredStates.includes(stateName);
  };

  const hasRegionalAvatar = (stateName: string) => {
    return unlockedAvatars.includes(stateName);
  };

  const hasStateArtifact = (stateName: string) => {
    return collectedArtifacts.some(artifact => artifact.origin === stateName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background/95 to-muted/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-green-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 px-4 relative">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-orange-500/20 backdrop-blur-sm border border-primary/20 text-primary px-6 py-3 rounded-full text-sm font-medium mb-6 animate-fade-in shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <MapPin className="w-4 h-4 animate-bounce" />
            States & Union Territories
            <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
            Discover India's
            <span className="text-transparent bg-gradient-to-r from-primary via-orange-500 to-green-600 bg-clip-text block animate-gradient-x">States & UTs</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6 animate-fade-in-up delay-200 leading-relaxed">
            Explore <span className="text-primary font-semibold">28 vibrant states</span> and <span className="text-orange-500 font-semibold">8 unique union territories</span>. Each region tells its own story through 
            rich heritage, diverse cultures, iconic monuments, and timeless traditions that span millennia.
          </p>

          {/* Game Progress Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8 animate-fade-in-up delay-300">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full border border-blue-200">
              <Trophy className="w-4 h-4" />
              <span className="font-semibold">Level {userLevel}</span>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
              <Map className="w-4 h-4" />
              <span className="font-semibold">{exploredStates.length} States Explored</span>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full border border-purple-200">
              <Crown className="w-4 h-4" />
              <span className="font-semibold">{unlockedAvatars.length} Avatars</span>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full border border-orange-200">
              <Gift className="w-4 h-4" />
              <span className="font-semibold">{collectedArtifacts.length} Artifacts</span>
            </div>
            
            {availableQuests.length > 0 && (
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full border border-red-200">
                <Compass className="w-4 h-4" />
                <span className="font-semibold">{availableQuests.length} Explorer Quests</span>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up delay-300">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
              onClick={() => {
                toast({
                  title: "Interactive Map Coming Soon!",
                  description: "Navigate India's heritage through an immersive map experience.",
                });
              }}
            >
              <Compass className="w-5 h-5 mr-2 group-hover:animate-spin" />
              Interactive Map
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 hover:border-primary/50 hover:bg-primary/5 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group backdrop-blur-sm"
              onClick={() => {
                const element = document.getElementById('states-grid');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Eye className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Explore States
            </Button>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fade-in-up delay-400">
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-primary/20 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Users className="w-8 h-8 text-primary mx-auto mb-3 group-hover:animate-bounce transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">{stateAnalytics.statesCount}</p>
              <p className="text-sm text-muted-foreground font-medium">States</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-orange-500/20 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <MapPin className="w-8 h-8 text-orange-500 mx-auto mb-3 group-hover:animate-bounce transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-500/80 bg-clip-text text-transparent">{stateAnalytics.utCount}</p>
              <p className="text-sm text-muted-foreground font-medium">Union Territories</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Globe className="w-8 h-8 text-green-500 mx-auto mb-3 group-hover:animate-spin transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-500 to-green-500/80 bg-clip-text text-transparent">{stateAnalytics.languagesCount}+</p>
              <p className="text-sm text-muted-foreground font-medium">Languages</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Landmark className="w-8 h-8 text-purple-500 mx-auto mb-3 group-hover:animate-pulse transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-purple-500/80 bg-clip-text text-transparent">{stateAnalytics.monumentCount}+</p>
              <p className="text-sm text-muted-foreground font-medium">Heritage Sites</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pb-16">
        <div className="container mx-auto" id="states-grid">
          
          {/* Filters Section */}
          <div className="mb-8 space-y-4 animate-fade-in-up delay-500">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors duration-200" />
                <Input
                  placeholder="Search by state, capital, or heritage..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gradient-to-r from-background to-background/95 border-2 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-orange-500/5 rounded-md opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value as "All" | GeoZone)}
                  className="px-4 py-2 bg-gradient-to-r from-background to-background/95 border-2 rounded-lg hover:border-primary/30 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg cursor-pointer"
                >
                  {ZONE_FILTERS.map(zone => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
                <Button
                  variant="outline"
                  className="border-2 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300 group relative overflow-hidden"
                  onClick={() => {
                    toast({
                      title: "Favorites Feature",
                      description: `You have ${favorites.length} favorite states saved.`,
                    });
                  }}
                >
                  <Heart className={`w-4 h-4 mr-2 transition-all duration-300 ${favorites.length > 0 ? 'text-red-500 animate-pulse' : 'group-hover:text-red-500'}`} />
                  Favorites ({favorites.length})
                  {favorites.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                  )}
                </Button>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground bg-gradient-to-r from-muted/20 via-muted/30 to-muted/20 p-3 rounded-lg backdrop-blur-sm border border-muted/30">
              Showing <span className="text-primary font-semibold">{filteredStates.length}</span> of <span className="text-orange-500 font-semibold">{enhancedStates.length}</span> locations
              {searchTerm && <span className="text-green-600 font-medium"> matching "{searchTerm}"</span>}
              {selectedZone !== "All" && <span className="text-purple-600 font-medium"> in {selectedZone}</span>}
            </div>
          </div>

          {/* States Grid Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-foreground via-primary to-orange-500 bg-clip-text text-transparent animate-fade-in-up delay-600">
              Explore All States & UTs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStates.map((item, index) => (
                <Card
                  key={item.name}
                  className="hover:shadow-2xl hover:shadow-primary/10 hover:scale-105 transition-all duration-500 cursor-pointer group relative overflow-hidden bg-gradient-to-br from-card to-card/50 border-2 hover:border-primary/30 backdrop-blur-sm animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => handleStateClick(item)}
                >
                  {/* Animated background overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Animated border glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-orange-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
                  
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <Badge 
                        variant="outline" 
                        className={`text-xs transition-all duration-300 group-hover:scale-110 ${
                          item.type === "State" 
                            ? "border-primary/50 text-primary bg-primary/5" 
                            : "border-orange-500/50 text-orange-500 bg-orange-500/5"
                        }`}
                      >
                        {item.type}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.name);
                          toast({
                            title: favorites.includes(item.name) ? "Removed from favorites" : "Added to favorites",
                            description: `${item.name} ${favorites.includes(item.name) ? "removed from" : "added to"} your favorites.`,
                          });
                        }}
                        className="p-2 h-8 w-8 hover:bg-red-500/10 transition-all duration-300 group/heart"
                      >
                        <Heart className={`w-4 h-4 transition-all duration-300 group-hover/heart:scale-125 ${
                          favorites.includes(item.name) 
                            ? 'fill-red-500 text-red-500 animate-pulse' 
                            : 'group-hover/heart:text-red-500'
                        }`} />
                      </Button>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-orange-500 group-hover:bg-clip-text transition-all duration-300">
                      {item.name}
                    </h3>
                    
                    <div className="flex items-center text-sm text-muted-foreground mb-3 group-hover:text-primary/80 transition-colors duration-300">
                      <MapPin className="w-4 h-4 mr-1 group-hover:animate-bounce" />
                      {item.capital}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 group-hover:text-foreground/80 transition-colors duration-300">
                      {item.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.famousFor.slice(0, 2).map((tag, idx) => (
                        <Badge 
                          key={idx} 
                          variant="secondary" 
                          className="text-xs hover:bg-primary/20 hover:text-primary transition-all duration-300 group-hover:animate-pulse"
                          style={{ animationDelay: `${idx * 100}ms` }}
                        >
                          {tag}
                        </Badge>
                      ))}
                      {item.famousFor.length > 2 && (
                        <Badge 
                          variant="secondary" 
                          className="text-xs hover:bg-orange-500/20 hover:text-orange-500 transition-all duration-300 group-hover:animate-pulse"
                          style={{ animationDelay: '200ms' }}
                        >
                          +{item.famousFor.length - 2}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Game Progress Indicators */}
                    <div className="flex items-center gap-3 text-xs mb-3">
                      {isStateExplored(item.name) && (
                        <div className="flex items-center gap-1 text-green-600">
                          <Map className="w-3 h-3 fill-current" />
                          <span>Explored</span>
                        </div>
                      )}
                      {hasRegionalAvatar(item.name) && (
                        <div className="flex items-center gap-1 text-purple-600">
                          <Crown className="w-3 h-3 fill-current" />
                          <span>Avatar</span>
                        </div>
                      )}
                      {hasStateArtifact(item.name) && (
                        <div className="flex items-center gap-1 text-orange-600">
                          <Trophy className="w-3 h-3 fill-current" />
                          <span>Artifact</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      {/* Primary explore button */}
                      <Button 
                        className="w-full hero-gradient text-white text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          exploreState(item);
                        }}
                      >
                        <Map className="w-3 h-3 mr-2" />
                        {isStateExplored(item.name) ? 'Re-explore' : 'Explore State'}
                      </Button>

                      {/* Game action buttons */}
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            collectStateArtifact(item);
                          }}
                          disabled={hasStateArtifact(item.name)}
                        >
                          <Gift className="w-3 h-3 mr-1" />
                          {hasStateArtifact(item.name) ? 'Found' : 'Artifact'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            unlockRegionalAvatar(item);
                          }}
                          disabled={hasRegionalAvatar(item.name) || userLevel < 5}
                        >
                          <Crown className="w-3 h-3 mr-1" />
                          {hasRegionalAvatar(item.name) ? 'Unlocked' : 'Avatar'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            startStateQuest(item);
                          }}
                        >
                          <Compass className="w-3 h-3 mr-1" />
                          Quest
                        </Button>
                      </div>

                      {/* XP indicator */}
                      <div className="flex items-center justify-center gap-2 text-xs text-blue-600">
                        <Sparkles className="w-3 h-3" />
                        <span>+60 XP</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* State Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {selectedState?.name}
              <Badge variant="outline" className="text-xs">
                {selectedState?.type}
              </Badge>
            </DialogTitle>
          </DialogHeader>
          {selectedState && (
            <ScrollArea className="max-h-[60vh] pr-4">
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Capital</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-semibold">{selectedState.capital}</p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Established</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-semibold">{selectedState.established}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Population</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-semibold">{selectedState.population}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      About
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{selectedState.description}</p>
                  </CardContent>
                </Card>

                {/* Monuments */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Landmark className="w-4 h-4" />
                      Major Monuments & Heritage Sites
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedState.monuments.map((monument, index) => (
                        <div key={index} className="flex items-center p-2 bg-muted rounded">
                          <Landmark className="w-4 h-4 mr-2 text-primary flex-shrink-0" />
                          <span className="text-sm">{monument}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Languages and Famous For */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Languages
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedState.languages.map((language, index) => (
                          <Badge key={index} variant="outline">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="w-4 h-4" />
                        Famous For
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedState.famousFor.map((item, index) => (
                          <Badge key={index} variant="secondary">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Festivals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      Major Festivals
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedState.festivals.map((festival, index) => (
                        <Badge key={index} variant="outline" className="bg-primary/10">
                          {festival}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* Quest Dialog */}
      <Dialog open={showQuestDialog} onOpenChange={setShowQuestDialog}>
        <DialogContent className="max-w-md">
          {activeQuest && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-green-600" />
                  State Explorer Quest Started!
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{activeQuest.title}</h3>
                  <p className="text-muted-foreground">{activeQuest.description}</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Quest Objectives:</h4>
                  <ul className="space-y-1 text-sm">
                    {activeQuest.requirements && activeQuest.requirements.map((req, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-semibold">
                    Rewards: {activeQuest.rewards.find(r => r.type === 'xp')?.value || 200} XP
                  </span>
                  {activeQuest.rewards.filter(r => r.type !== 'xp').length > 0 && (
                    <span> + Regional Avatar</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={() => {
                      setShowQuestDialog(false);
                      navigate('/game');
                    }}
                    className="flex-1"
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    View Progress
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowQuestDialog(false)}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default States;