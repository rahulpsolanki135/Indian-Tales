import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  Calendar, 
  MapPin, 
  Heart, 
  Star,
  Search,
  Compass,
  Eye,
  Share2,
  BookmarkPlus,
  PartyPopper,
  Clock,
  Sparkles,
  Sun,
  Filter,
  Gift,
  Users,
  Info,
  Globe,
  Landmark,
  Music,
  PieChart,
  ArrowRight,
  X,
  TrendingUp
} from "lucide-react";

// Custom CSS animations for enhanced UI effects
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
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.4); }
    50% { box-shadow: 0 0 30px rgba(168, 85, 247, 0.6); }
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
  
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .animate-pulse-glow {
    animation: pulse-glow 2s ease-in-out infinite;
  }
  
  .delay-100 { animation-delay: 100ms; }
  .delay-200 { animation-delay: 200ms; }
  .delay-300 { animation-delay: 300ms; }
  .delay-400 { animation-delay: 400ms; }
  .delay-500 { animation-delay: 500ms; }
  .delay-600 { animation-delay: 600ms; }
  .delay-700 { animation-delay: 700ms; }
  .delay-800 { animation-delay: 800ms; }
  .delay-1000 { animation-delay: 1000ms; }
  .delay-2000 { animation-delay: 2000ms; }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

interface Festival {
  name: string;
  date: string;
  image: string;
  description: string;
  whyCelebrated?: string;
  traditions?: string[];
  regions?: string[];
  significance?: string;
  duration?: string;
  popularFoods?: string[];
  colors?: string[];
  category?: "Religious" | "Harvest" | "Regional" | "National" | "Cultural";
}

const MONTHS = [
  "All",
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const FESTIVAL_CATEGORIES: Array<"All" | NonNullable<Festival["category"]>> = [
  "All", "Religious", "Harvest", "Regional", "National", "Cultural"
];

const CATEGORY_STYLE_MAP: Record<NonNullable<Festival["category"]>, string> = {
  Religious: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Harvest: "bg-green-500/20 text-green-300 border-green-500/30",
  Regional: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  National: "bg-red-500/20 text-red-300 border-red-500/30",
  Cultural: "bg-purple-500/20 text-purple-300 border-purple-500/30"
};

const getCategoryBadgeStyle = (category?: Festival["category"]) => {
  if (!category) {
    return "bg-purple-500/20 text-purple-300 border-purple-500/30";
  }
  return CATEGORY_STYLE_MAP[category] ?? "bg-purple-500/20 text-purple-300 border-purple-500/30";
};

const getCategoryColor = (category?: Festival["category"]) => {
  const colors = {
    Religious: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Harvest: "bg-green-100 text-green-800 border-green-200", 
    Regional: "bg-blue-100 text-blue-800 border-blue-200",
    National: "bg-red-100 text-red-800 border-red-200",
    Cultural: "bg-purple-100 text-purple-800 border-purple-200"
  };
  return category ? colors[category] : colors.Cultural;
};

// Comprehensive Indian festivals data throughout the year
const festivals: Festival[] = [
  // JANUARY FESTIVALS
  {
    name: "Makar Sankranti",
    date: "January 14",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Harvest festival marking the transition of the sun into Capricorn.",
    category: "Harvest",
    whyCelebrated: "Makar Sankranti marks the end of winter solstice and the beginning of longer days. It celebrates the harvest season and honors the Sun God (Surya).",
    traditions: [
      "Flying colorful kites in the sky",
      "Taking holy dips in sacred rivers",
      "Preparing and sharing tilgul (sesame and jaggery sweets)",
      "Lighting bonfires and dancing around them"
    ],
    regions: ["All over India", "Different names in different states"],
    significance: "The festival represents unity, joy, and gratitude for the harvest.",
    duration: "1-3 days",
    popularFoods: ["Tilgul", "Khichdi", "Pongal", "Til ke laddu"],
    colors: ["Yellow", "Orange", "Red", "Green"]
  },
  {
    name: "Pongal",
    date: "January 14-17",
    image: "https://images.unsplash.com/photo-1578502002476-dda73a4c4b55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Four-day Tamil harvest festival with traditional food and celebrations.",
    category: "Regional",
    whyCelebrated: "Pongal celebrates the harvest season and honors the Sun God, cattle, and nature's abundance in Tamil culture.",
    traditions: [
      "Cooking Pongal (sweet rice dish) in clay pots",
      "Decorating homes with kolam (rangoli) designs",
      "Honoring cattle by decorating them with garlands",
      "Flying colorful kites and traditional games"
    ],
    regions: ["Tamil Nadu", "Puducherry", "Sri Lanka"],
    significance: "The festival celebrates the relationship between humans, nature, and agriculture.",
    duration: "4 days",
    popularFoods: ["Sweet Pongal", "Ven Pongal", "Sugarcane", "Coconut"],
    colors: ["Yellow", "Green", "Red", "Orange"]
  },
  {
    name: "Lohri",
    date: "January 13",
    image: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Punjabi folk festival celebrating the harvest of winter crops.",
    category: "Harvest",
    whyCelebrated: "Lohri marks the end of winter and celebrates the harvest of sugarcane crop. It honors the Sun God and prays for abundant crops.",
    traditions: [
      "Lighting bonfires and dancing around them",
      "Throwing sesame seeds, jaggery, and popcorn into fire",
      "Singing traditional Lohri songs",
      "Performing Bhangra and Gidda dances"
    ],
    regions: ["Punjab", "Haryana", "Delhi", "Himachal Pradesh"],
    significance: "The festival celebrates fertility, prosperity, and community bonds.",
    duration: "1 day",
    popularFoods: ["Til", "Gur", "Popcorn", "Makki ki roti"],
    colors: ["Orange", "Yellow", "Red"]
  },
  {
    name: "Vasant Panchami",
    date: "January/February",
    image: "https://images.unsplash.com/photo-1578902102331-09897f345dfd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Goddess Saraswati worship marking arrival of spring and knowledge.",
    category: "Religious",
    whyCelebrated: "Vasant Panchami celebrates the arrival of spring season and honors Goddess Saraswati, the deity of knowledge, music, arts, and wisdom.",
    traditions: [
      "Worshipping Goddess Saraswati with yellow flowers",
      "Wearing yellow clothes and eating yellow foods",
      "Flying kites in vibrant yellow color",
      "Children learning their first letters (Akshar-Abhyasam)"
    ],
    regions: ["All over India", "Nepal", "Particularly popular in North India"],
    significance: "The festival celebrates knowledge, learning, and the divine feminine energy of wisdom.",
    duration: "1 day",
    popularFoods: ["Yellow rice", "Kesari halwa", "Yellow sweets"],
    colors: ["Yellow", "Mustard", "Golden", "Saffron"]
  },

  // FEBRUARY FESTIVALS
  {
    name: "Mahashivratri",
    date: "February/March",
    image: "https://images.unsplash.com/photo-1578895263687-913ba2ad8e46?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Night dedicated to Lord Shiva with fasting and prayers.",
    category: "Religious",
    whyCelebrated: "Mahashivratri celebrates the marriage of Lord Shiva and Goddess Parvati, and commemorates the night when Shiva performed the Tandava dance of creation, preservation, and destruction.",
    traditions: [
      "Observing fast throughout the day and night",
      "Offering Bilva leaves, milk, and honey to Shiva Lingam",
      "Chanting 'Om Namah Shivaya' and reciting Shiva mantras",
      "Staying awake all night in prayer and meditation"
    ],
    regions: ["All over India", "Nepal", "Mauritius"],
    significance: "The festival represents spiritual awakening and the triumph of light over darkness.",
    duration: "1 night and day",
    popularFoods: ["Fruits", "Milk", "Thandai", "Fasting foods"],
    colors: ["White", "Blue", "Saffron", "Red"]
  },

  // MARCH FESTIVALS
  {
    name: "Holi",
    date: "March",
    image: "https://images.unsplash.com/photo-1578895263761-24d0a3c7496d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival of colors celebrating spring, love, and the victory of good over evil.",
    category: "Religious",
    whyCelebrated: "Holi celebrates the victory of good over evil, commemorating the triumph of devotee Prahlad over the demoness Holika. It also celebrates the divine love between Radha and Krishna and marks the arrival of spring.",
    traditions: [
      "Playing with colored powders and water",
      "Lighting bonfires on Holika Dahan",
      "Singing and dancing to traditional folk songs",
      "Sharing sweets and festive foods with neighbors",
      "Applying gulal (colored powder) on friends and family"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Trinidad"],
    significance: "Holi represents love, forgiveness, and the triumph of good over evil.",
    duration: "2 days",
    popularFoods: ["Gujiya", "Mathri", "Dahi Bhalla", "Thandai"],
    colors: ["All colors", "Red", "Yellow", "Pink", "Green"]
  },
  {
    name: "Chaitra Navratri",
    date: "March/April",
    image: "https://images.unsplash.com/photo-1578895263934-7d60b51a3c13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Nine-day festival worshipping Goddess Durga marking the New Year.",
    category: "Religious",
    whyCelebrated: "Chaitra Navratri marks the beginning of the Hindu New Year and celebrates the nine forms of Goddess Durga. It commemorates the victory of good over evil.",
    traditions: [
      "Daily worship of nine forms of Goddess Durga",
      "Observing fasts and eating sattvic food",
      "Reciting Durga Saptashati and devotional songs",
      "Performing Kanya Pujan on the final day"
    ],
    regions: ["North India", "Gujarat", "Rajasthan", "Maharashtra"],
    significance: "The festival celebrates new beginnings and divine feminine power.",
    duration: "9 days",
    popularFoods: ["Sabudana khichdi", "Kuttu flour dishes", "Fruits"],
    colors: ["Red", "Yellow", "Green", "Orange", "White", "Blue", "Pink", "Violet"]
  },
  {
    name: "Gudi Padwa",
    date: "March/April",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "New Year festival of Maharashtra celebrated with gudis and feasts.",
    category: "Regional",
    whyCelebrated: "Gudi Padwa celebrates the Marathi New Year and marks the beginning of spring. It commemorates the victory of King Shalivahana over enemies.",
    traditions: [
      "Erecting colorful Gudi flags outside homes",
      "Decorating homes with mango leaves and marigolds",
      "Preparing traditional Maharashtrian feast",
      "Wearing new clothes and exchanging gifts"
    ],
    regions: ["Maharashtra", "Goa", "Karnataka", "Andhra Pradesh"],
    significance: "The festival celebrates new beginnings, prosperity, and cultural heritage.",
    duration: "1 day",
    popularFoods: ["Puran Poli", "Shrikhand", "Aamras", "Poori"],
    colors: ["Yellow", "Red", "Green", "Saffron"]
  },

  // APRIL FESTIVALS  
  {
    name: "Rama Navami",
    date: "April",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of Lord Rama's birth.",
    category: "Religious",
    whyCelebrated: "Rama Navami celebrates the birth of Lord Rama, the seventh avatar of Lord Vishnu and the hero of the epic Ramayana. The festival honors his ideals of righteousness.",
    traditions: [
      "Reading and reciting Ramayana in temples and homes",
      "Organizing processions with Rama's idol",
      "Singing bhajans and devotional songs",
      "Decorating Rama temples with flowers"
    ],
    regions: ["All over India", "Nepal", "Particularly popular in North India"],
    significance: "The festival celebrates dharma, righteousness, and the ideal of perfect living.",
    duration: "1 day",
    popularFoods: ["Panakam (jaggery drink)", "Kosambari", "Payasam", "Fruits"],
    colors: ["Yellow", "Red", "Orange", "Green"]
  },
  {
    name: "Hanuman Jayanti",
    date: "April",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Birth of Lord Hanuman, the symbol of strength and devotion.",
    category: "Religious",
    whyCelebrated: "Hanuman Jayanti celebrates the birth of Lord Hanuman, the devoted follower of Lord Rama. Known for his immense strength and unwavering devotion.",
    traditions: [
      "Reciting Hanuman Chalisa and Sundarkand",
      "Applying sindoor (vermillion) to Hanuman idols",
      "Organizing strength competitions",
      "Distributing prasad of besan laddu"
    ],
    regions: ["All over India", "Nepal", "Trinidad", "Mauritius"],
    significance: "The festival celebrates devotion, strength, courage, and selfless service.",
    duration: "1 day",
    popularFoods: ["Besan laddu", "Churma", "Fruits", "Milk"],
    colors: ["Red", "Orange", "Yellow", "Saffron"]
  },
  {
    name: "Baisakhi",
    date: "April 13/14",
    image: "https://images.unsplash.com/photo-1578895263872-0f8e4e0f5d1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Harvest festival and Sikh New Year celebrated in Punjab.",
    category: "Harvest",
    whyCelebrated: "Baisakhi celebrates the spring harvest and marks the Sikh New Year. It commemorates the formation of the Khalsa Panth by Guru Gobind Singh in 1699.",
    traditions: [
      "Visiting Gurudwaras and offering prayers",
      "Performing traditional Bhangra and Gidda dances",
      "Organizing colorful processions (Nagar Kirtan)",
      "Sharing community meals (Langar)"
    ],
    regions: ["Punjab", "Haryana", "Himachal Pradesh", "Delhi"],
    significance: "The festival celebrates harvest abundance, community spirit, and Sikh heritage.",
    duration: "1 day",
    popularFoods: ["Sarson da saag", "Makki di roti", "Lassi", "Chole bhature"],
    colors: ["Yellow", "Orange", "Blue", "White"]
  },

  // MAY FESTIVALS
  {
    name: "Akshaya Tritiya",
    date: "May",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Auspicious day for new beginnings and buying gold.",
    category: "Religious",
    whyCelebrated: "Akshaya Tritiya is considered one of the most auspicious days in the Hindu calendar. 'Akshaya' means never diminishing, and it's believed that any good deed brings eternal benefits.",
    traditions: [
      "Buying gold, silver, and precious items",
      "Starting new ventures and businesses",
      "Performing charity and donating to the needy",
      "Worshipping Lord Vishnu and Goddess Lakshmi"
    ],
    regions: ["All over India", "Nepal", "Business communities"],
    significance: "The festival celebrates prosperity, wealth, and auspicious new beginnings.",
    duration: "1 day",
    popularFoods: ["Sweets", "Kheer", "Halwa", "Traditional feast"],
    colors: ["Gold", "Yellow", "Red", "Green"]
  },
  {
    name: "Buddha Purnima",
    date: "May",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of the birth, enlightenment and death of Lord Buddha.",
    category: "Religious",
    whyCelebrated: "Buddha Purnima celebrates three significant events in Lord Buddha's life - his birth, enlightenment, and death (Parinirvana). The festival honors Buddha's teachings of peace and compassion.",
    traditions: [
      "Visiting Buddhist temples and monasteries",
      "Meditation and chanting Buddhist prayers",
      "Decorating Buddha statues with flowers",
      "Practicing acts of kindness and charity"
    ],
    regions: ["All over India", "Nepal", "Buddhist communities worldwide"],
    significance: "The festival celebrates peace, compassion, wisdom, and the path to enlightenment.",
    duration: "1 day",
    popularFoods: ["Kheer", "Fruits", "Vegetarian meals", "Sweet rice"],
    colors: ["White", "Yellow", "Orange", "Blue"]
  },

  // JUNE FESTIVALS
  {
    name: "Jagannath Rath Yatra",
    date: "June/July",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Chariot festival of Lord Jagannath in Puri.",
    category: "Religious",
    whyCelebrated: "Jagannath Rath Yatra celebrates Lord Jagannath's journey to visit his aunt's temple. The massive chariots provide darshan to devotees who cannot enter the main temple.",
    traditions: [
      "Pulling the massive wooden chariots with ropes",
      "Singing devotional songs during the procession",
      "Offering prayers and flowers to the deities",
      "Preparing mahaprasad for distribution"
    ],
    regions: ["Puri, Odisha", "ISKCON temples worldwide"],
    significance: "The festival celebrates divine accessibility and the universal nature of God's love.",
    duration: "9 days",
    popularFoods: ["Mahaprasad", "Kheer", "Rasgulla", "Sweet rice"],
    colors: ["Yellow", "Red", "Green", "White"]
  },

  // JULY FESTIVALS
  {
    name: "Guru Purnima",
    date: "July",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival to honor spiritual and academic teachers.",
    category: "Cultural",
    whyCelebrated: "Guru Purnima honors the spiritual and academic gurus who guide us on the path of knowledge and enlightenment. It celebrates the guru-disciple tradition.",
    traditions: [
      "Offering prayers and flowers to gurus",
      "Seeking blessings from teachers and mentors",
      "Organizing cultural programs honoring educators",
      "Reading spiritual texts and teachings"
    ],
    regions: ["All over India", "Nepal", "Hindu and Buddhist communities"],
    significance: "The festival celebrates the importance of knowledge, learning, and teacher-student relationships.",
    duration: "1 day",
    popularFoods: ["Sweets", "Fruits", "Kheer", "Prasad"],
    colors: ["Yellow", "Orange", "White", "Red"]
  },

  // AUGUST FESTIVALS
  {
    name: "Raksha Bandhan",
    date: "August",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of brother-sister bond with rakhi tying.",
    category: "Cultural",
    whyCelebrated: "Raksha Bandhan celebrates the sacred bond between brothers and sisters. The festival signifies the brother's promise to protect his sister and the sister's prayers for her brother's well-being.",
    traditions: [
      "Sisters tying colorful rakhis on brothers' wrists",
      "Brothers giving gifts and money to sisters",
      "Performing aarti and applying tilaka",
      "Sharing sweets and family feasts"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Indian diaspora worldwide"],
    significance: "The festival celebrates sibling love, protection, and family bonds.",
    duration: "1 day",
    popularFoods: ["Sweets", "Kheer", "Halwa", "Dry fruits"],
    colors: ["Red", "Yellow", "Golden", "Pink", "Green"]
  },
  {
    name: "Janmashtami",
    date: "August",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of Lord Krishna's birth.",
    category: "Religious",
    whyCelebrated: "Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Lord Vishnu. Born to destroy evil and restore righteousness, Krishna is worshipped as the divine child.",
    traditions: [
      "Fasting until midnight (Krishna's birth time)",
      "Decorating Krishna temples and homes",
      "Performing Dahi Handi (pot-breaking) competitions",
      "Singing bhajans and Krishna kirtans"
    ],
    regions: ["All over India", "Nepal", "ISKCON centers worldwide"],
    significance: "The festival celebrates divine love, protection of dharma, and childhood innocence.",
    duration: "1-2 days",
    popularFoods: ["Makhan (butter)", "Mishri", "Panjiri", "Kheer"],
    colors: ["Yellow", "Blue", "White", "Green"]
  },

  // SEPTEMBER FESTIVALS
  {
    name: "Ganesh Chaturthi",
    date: "August/September",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival celebrating Lord Ganesha's birthday with grand processions and prayers.",
    category: "Religious",
    whyCelebrated: "Ganesh Chaturthi celebrates the birth of Lord Ganesha, the remover of obstacles and the patron of arts and sciences. People bring home Ganesha idols and worship him for wisdom and prosperity.",
    traditions: [
      "Installing colorful Ganesha idols in homes and pandals",
      "Offering modaks (sweet dumplings) to Lord Ganesha",
      "Singing devotional songs and prayers",
      "Grand processions during visarjan (immersion)"
    ],
    regions: ["Maharashtra", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Goa"],
    significance: "The festival brings communities together and celebrates new beginnings.",
    duration: "1-11 days",
    popularFoods: ["Modak", "Laddu", "Puran Poli", "Coconut rice"],
    colors: ["Red", "Yellow", "Orange", "Green"]
  },
  {
    name: "Onam",
    date: "August/September",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Kerala's harvest festival honoring King Mahabali.",
    category: "Regional",
    whyCelebrated: "Onam celebrates the homecoming of the beloved demon king Mahabali, who ruled Kerala with justice and prosperity. The festival honors his annual visit to his subjects.",
    traditions: [
      "Creating intricate Pookalam (flower carpets)",
      "Preparing elaborate Onam Sadhya (feast)",
      "Performing traditional Kathakali and Mohiniyattam dances",
      "Organizing Vallam Kali (boat races)"
    ],
    regions: ["Kerala", "Tamil Nadu", "Malayali communities worldwide"],
    significance: "The festival celebrates equality, prosperity, and cultural heritage of Kerala.",
    duration: "10 days",
    popularFoods: ["Onam Sadhya", "Payasam", "Avial", "Sambar"],
    colors: ["Golden yellow", "White", "Green", "Red"]
  },
  {
    name: "Navratri",
    date: "September/October",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Nine-night festival worshipping Goddess Durga in her nine different forms.",
    category: "Religious",
    whyCelebrated: "Navratri honors the nine forms of Goddess Durga over nine nights, celebrating the divine feminine energy (Shakti). Each day is dedicated to a different avatar of the goddess.",
    traditions: [
      "Daily prayers to different forms of Goddess Durga",
      "Traditional Garba and Dandiya Raas dances",
      "Fasting and eating only specific foods",
      "Wearing different colors each day"
    ],
    regions: ["Gujarat", "Rajasthan", "Maharashtra", "West Bengal"],
    significance: "The festival celebrates divine feminine power and spiritual purification.",
    duration: "9 nights",
    popularFoods: ["Sabudana khichdi", "Fruit", "Milk", "Vrat recipes"],
    colors: ["Different color each day", "Red", "Yellow", "Green", "Orange"]
  },
  {
    name: "Durga Puja",
    date: "September/October",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration honoring Goddess Durga's victory over the buffalo demon Mahishasura.",
    category: "Religious",
    whyCelebrated: "Durga Puja celebrates the victory of Goddess Durga over the buffalo demon Mahishasura, symbolizing the triumph of good over evil. It also marks the homecoming of the goddess.",
    traditions: [
      "Installing artistic Durga idols in decorative pandals",
      "Daily prayers and cultural programs",
      "Traditional dhunuchi dance with incense",
      "Grand immersion procession on Dashami"
    ],
    regions: ["West Bengal", "Assam", "Odisha", "Tripura", "Bangladesh"],
    significance: "The festival celebrates feminine power and the victory of righteousness.",
    duration: "10 days",
    popularFoods: ["Bhog", "Fish curry", "Khichuri", "Payesh"],
    colors: ["Red", "White", "Gold", "Yellow"]
  },

  // OCTOBER FESTIVALS
  {
    name: "Dussehra",
    date: "October",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival celebrating Lord Rama's victory over Ravana.",
    category: "Religious",
    whyCelebrated: "Dussehra celebrates the victory of Lord Rama over the ten-headed demon king Ravana, symbolizing the triumph of good over evil. It also commemorates Goddess Durga's victory.",
    traditions: [
      "Burning giant effigies of Ravana, Meghnath, and Kumbhakarna",
      "Organizing Ramlila performances depicting Ramayana",
      "Worshipping weapons and tools (Ayudha Puja)",
      "Exchanging Apta leaves as symbols of gold"
    ],
    regions: ["All over India", "Nepal", "Particularly grand in North India"],
    significance: "The festival celebrates the victory of truth over falsehood and righteousness over evil.",
    duration: "1 day",
    popularFoods: ["Sweets", "Jalebi", "Samosa", "Traditional feast"],
    colors: ["Red", "Yellow", "Orange", "Green"]
  },
  {
    name: "Karva Chauth",
    date: "October",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Fasting ritual by married women for husband's long life.",
    category: "Cultural",
    whyCelebrated: "Karva Chauth is observed by married Hindu women who fast from sunrise to moonrise for the safety, well-being, and longevity of their husbands.",
    traditions: [
      "Dawn to moonrise fasting without food or water",
      "Applying henna (mehndi) on hands with intricate designs",
      "Dressing in red/pink saris with traditional jewelry",
      "Breaking fast only after seeing moon through a sieve"
    ],
    regions: ["North India", "Rajasthan", "Punjab", "Haryana", "Uttar Pradesh"],
    significance: "This festival celebrates marital love, devotion, and the strength of married women in Indian culture.",
    duration: "1 day",
    popularFoods: ["Sweets after breaking fast", "Fruits", "Traditional dinner"],
    colors: ["Red", "Pink", "Maroon", "Orange", "Golden"]
  },
  {
    name: "Diwali",
    date: "October/November",
    image: "https://images.unsplash.com/photo-1578895263761-24d0a3c7496d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival of lights, symbolizing victory of light over darkness.",
    category: "Religious",
    whyCelebrated: "Diwali commemorates Lord Rama's return to Ayodhya after 14 years of exile and his victory over the demon king Ravana. It celebrates the victory of light over darkness and good over evil.",
    traditions: [
      "Lighting diyas (oil lamps) and candles",
      "Creating beautiful rangoli designs",
      "Bursting fireworks and crackers",
      "Exchanging gifts and sweets",
      "Worshipping Goddess Lakshmi for prosperity"
    ],
    regions: ["All over India", "Nepal", "Sri Lanka", "Malaysia", "Singapore"],
    significance: "Diwali represents the triumph of light over darkness and brings families together.",
    duration: "5 days",
    popularFoods: ["Laddu", "Barfi", "Samosa", "Kaju Katli", "Gulab Jamun"],
    colors: ["Gold", "Red", "Yellow", "Orange", "White"]
  },

  // NOVEMBER FESTIVALS
  {
    name: "Govardhan Puja",
    date: "November",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of Lord Krishna's lifting of Govardhan hill.",
    category: "Religious",
    whyCelebrated: "Govardhan Puja commemorates Lord Krishna's divine act of lifting the Govardhan hill to protect the villagers of Vrindavan from torrential rains sent by Indra.",
    traditions: [
      "Creating small hillocks representing Govardhan hill",
      "Decorating the hillocks with flowers and food offerings",
      "Performing parikrama around the Govardhan hillock",
      "Offering 56 different food items (Chhappan Bhog)"
    ],
    regions: ["Uttar Pradesh", "Mathura-Vrindavan", "Rajasthan", "Gujarat"],
    significance: "This festival emphasizes environmental protection, divine grace, and the power of devotion.",
    duration: "1 day",
    popularFoods: ["Chhappan Bhog", "Makhan Mishri", "Laddu", "Kheer"],
    colors: ["Yellow", "Green", "Orange", "Red", "Blue"]
  },
  {
    name: "Bhai Dooj",
    date: "November",
    image: "https://images.unsplash.com/photo-1578895263932-6ac10b8e5e2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Festival celebrating sibling love, similar to Raksha Bandhan.",
    category: "Cultural",
    whyCelebrated: "Bhai Dooj celebrates the sacred bond between brothers and sisters. Legend says that when Yamraj visited his sister Yamuna, she applied tilaka on his forehead and blessed him.",
    traditions: [
      "Sisters applying tilaka on brothers' foreheads",
      "Sisters performing aarti for brothers' well-being",
      "Brothers giving gifts and promising protection",
      "Sharing festive meals and sweets together"
    ],
    regions: ["All India", "Especially North India", "Maharashtra", "Gujarat"],
    significance: "This festival reinforces family values, sibling love, and protective relationships.",
    duration: "1 day",
    popularFoods: ["Sweets", "Special family meals", "Kheer", "Halwa"],
    colors: ["Red", "Yellow", "Orange", "Pink", "Green"]
  },

  // DECEMBER FESTIVALS
  {
    name: "Gita Jayanti",
    date: "December",
    image: "https://images.unsplash.com/photo-1578895263726-1edae8e63d0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Celebration of the day Bhagavad Gita was revealed to Arjuna.",
    category: "Religious",
    whyCelebrated: "Gita Jayanti commemorates the day when Lord Krishna delivered the sacred Bhagavad Gita to Arjuna on the battlefield of Kurukshetra. This divine discourse contains the essence of Hindu philosophy.",
    traditions: [
      "Reciting and reading verses from the Bhagavad Gita",
      "Organizing satsangs and spiritual discourses",
      "Performing special pujas to Lord Krishna",
      "Distributing free copies of the Bhagavad Gita"
    ],
    regions: ["All India", "Kurukshetra (Haryana)", "ISKCON temples worldwide"],
    significance: "This day celebrates the universal wisdom of the Bhagavad Gita and its relevance in guiding humanity.",
    duration: "1 day",
    popularFoods: ["Prasadam", "Simple vegetarian meals", "Kheer", "Fruits"],
    colors: ["Yellow", "Saffron", "White", "Blue", "Green"]
  },
  {
    name: "Christmas",
    date: "December 25",
    image: "https://images.unsplash.com/photo-1578895263865-9a8ad2b93f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Though primarily Christian, it is widely celebrated across India.",
    category: "National",
    whyCelebrated: "Christmas celebrates the birth of Jesus Christ. In India, it is celebrated by people of all faiths as a festival of love, peace, and goodwill, representing universal values.",
    traditions: [
      "Attending midnight mass and church services",
      "Decorating Christmas trees with lights",
      "Exchanging gifts and Christmas cards",
      "Preparing special Christmas cakes and meals",
      "Singing Christmas carols"
    ],
    regions: ["All India", "Especially Kerala", "Goa", "Northeast India"],
    significance: "Christmas promotes universal values of love, peace, and brotherhood, transcending religious boundaries.",
    duration: "1 day",
    popularFoods: ["Christmas cake", "Plum cake", "Wine", "Roast chicken"],
    colors: ["Red", "Green", "Gold", "White", "Silver"]
  }
];

const Festivals = () => {
  const { toast } = useToast();
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (festivalName: string) => {
    setFavorites(prev => 
      prev.includes(festivalName) 
        ? prev.filter(name => name !== festivalName)
        : [...prev, festivalName]
    );
  };

  const shareFestival = (festival: Festival) => {
    if (navigator.share) {
      navigator.share({
        title: `${festival.name} Festival`,
        text: festival.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(
        `Check out ${festival.name} festival! ${festival.description} - ${window.location.href}`
      );
    }
  };
  
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const currentMonthName = useMemo(
    () => new Date().toLocaleString("en-US", { month: "long" }),
    []
  );

  const festivalAnalytics = useMemo(() => {
    const monthlyCounts = MONTHS.slice(1).map(month => ({
      month,
      count: festivals.filter(festival =>
        festival.date.toLowerCase().includes(month.toLowerCase())
      ).length
    }));

    const categoriesCount = festivals.reduce((acc, festival) => {
      const resolvedCategory: NonNullable<Festival["category"]> = festival.category ?? "Cultural";
      acc[resolvedCategory] = (acc[resolvedCategory] ?? 0) + 1;
      return acc;
    }, {} as Record<NonNullable<Festival["category"]>, number>);

    const totalTraditions = festivals.reduce(
      (acc, festival) => acc + (festival.traditions?.length ?? 0),
      0
    );

    const topMonths = [...monthlyCounts]
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    return {
      monthlyCounts,
      categoriesCount,
      totalTraditions,
      topMonths
    };
  }, []);

  const maxMonthlyCount = useMemo(
    () => festivalAnalytics.monthlyCounts.reduce((max, item) => Math.max(max, item.count), 1),
    [festivalAnalytics]
  );

  const categoryBreakdown = useMemo(
    () =>
      Object.entries(festivalAnalytics.categoriesCount)
        .map(([key, value]) => ({
          category: key as NonNullable<Festival["category"]>,
          count: value
        }))
        .sort((a, b) => b.count - a.count),
    [festivalAnalytics]
  );

  const averageTraditions = useMemo(
    () => Math.round(festivalAnalytics.totalTraditions / festivals.length) || 0,
    [festivalAnalytics]
  );

  const uniqueCategoriesCount = useMemo(
    () => Object.keys(festivalAnalytics.categoriesCount).length,
    [festivalAnalytics]
  );

  const filteredFestivals = useMemo(() => {
    return festivals.filter(festival => {
      const matchesSearch = festival.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           festival.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesMonth = selectedMonth === "All" || 
                          festival.date.toLowerCase().includes(selectedMonth.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || 
                             festival.category === selectedCategory;

      const matchesFavorites = !showFavoritesOnly || favorites.includes(festival.name);
      
      return matchesSearch && matchesMonth && matchesCategory && matchesFavorites;
    });
  }, [searchTerm, selectedMonth, selectedCategory, showFavoritesOnly, favorites]);

  const spotlightFestival = useMemo(() => {
    if (filteredFestivals.length > 0) {
      return [...filteredFestivals].sort(
        (a, b) => (b.traditions?.length ?? 0) - (a.traditions?.length ?? 0)
      )[0];
    }

    const currentMonthMatch = festivals.find(festival =>
      festival.date.toLowerCase().includes(currentMonthName.toLowerCase())
    );

    return currentMonthMatch ?? festivals[0];
  }, [filteredFestivals, currentMonthName]);

  const busiestMonth = festivalAnalytics.topMonths[0];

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
            <Calendar className="w-4 h-4 animate-bounce" />
            Festival Calendar
            <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
            Celebrate India's
            <span className="text-transparent bg-gradient-to-r from-primary via-orange-500 to-green-600 bg-clip-text block animate-gradient-x">Vibrant Festivals</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up delay-200 leading-relaxed">
            Experience the <span className="text-primary font-semibold">colors, traditions, and joy</span> of India's diverse cultural celebrations. From 
            <span className="text-orange-500 font-semibold"> harvest festivals</span> to <span className="text-green-600 font-semibold">religious celebrations</span>, discover the rich tapestry of Indian heritage throughout the year.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up delay-300">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
              onClick={() => {
                const element = document.getElementById('festivals-grid');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Compass className="w-5 h-5 mr-2 group-hover:animate-spin" />
              Explore Festivals
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 hover:border-primary/50 hover:bg-primary/5 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group backdrop-blur-sm"
              onClick={() => {
                toast({
                  title: "Festival Calendar Coming Soon!",
                  description: "Interactive calendar to plan your festival experiences.",
                });
              }}
            >
              <Eye className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              View Calendar
            </Button>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fade-in-up delay-400">
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-primary/20 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <PartyPopper className="w-8 h-8 text-primary mx-auto mb-3 group-hover:animate-bounce transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">{festivals.length}</p>
              <p className="text-sm text-muted-foreground font-medium">Festivals</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-orange-500/20 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Calendar className="w-8 h-8 text-orange-500 mx-auto mb-3 group-hover:animate-bounce transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-500/80 bg-clip-text text-transparent">12</p>
              <p className="text-sm text-muted-foreground font-medium">Months</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Globe className="w-8 h-8 text-green-500 mx-auto mb-3 group-hover:animate-spin transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-500 to-green-500/80 bg-clip-text text-transparent">{uniqueCategoriesCount}</p>
              <p className="text-sm text-muted-foreground font-medium">Categories</p>
            </div>
            <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group backdrop-blur-sm">
              <div className="relative">
                <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-3 group-hover:animate-pulse transition-all duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500/20 rounded-full group-hover:animate-ping"></div>
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-purple-500/80 bg-clip-text text-transparent">{festivalAnalytics.totalTraditions}+</p>
              <p className="text-sm text-muted-foreground font-medium">Traditions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pb-16">
        <div className="container mx-auto" id="festivals-grid">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
                <PartyPopper className="w-6 h-6 text-purple-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Festivals Catalogued</p>
                <p className="text-3xl font-bold text-white mt-1">{festivals.length}</p>
                <p className="text-xs text-slate-500 mt-2">Spanning every season and region across India</p>
              </div>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-500/20 border border-blue-500/30">
                <PieChart className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Celebration Styles</p>
                <p className="text-3xl font-bold text-white mt-1">{uniqueCategoriesCount}</p>
                <p className="text-xs text-slate-500 mt-2">Religious, harvest, regional, national, and cultural highlights</p>
              </div>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/30">
                <Sparkles className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Traditions Documented</p>
                <p className="text-3xl font-bold text-white mt-1">{festivalAnalytics.totalTraditions}</p>
                <p className="text-xs text-slate-500 mt-2">An average of {averageTraditions}+ rituals per celebration</p>
              </div>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30">
                <Heart className="w-6 h-6 text-rose-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Your Saved Favorites</p>
                <p className="text-3xl font-bold text-white mt-1">{favorites.length}</p>
                <p className="text-xs text-slate-500 mt-2">Keep track of the festivals that inspire you</p>
              </div>
            </div>
          </div>

          {spotlightFestival && (
            <div className="mb-12 grid lg:grid-cols-[2fr_1fr] gap-6 items-stretch">
              <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-slate-900/60 shadow-2xl backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-pink-500/10" />
                <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-6 p-6">
                  <div className="relative overflow-hidden rounded-2xl min-h-[220px]">
                    <img
                      src={spotlightFestival.image}
                      alt={spotlightFestival.name}
                      className="h-full w-full object-cover rounded-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-2xl" />
                    <div className="absolute top-4 left-4">
                      <Badge className={`text-xs px-3 py-1 ${getCategoryBadgeStyle(spotlightFestival.category)}`}>
                        Spotlight • {spotlightFestival.category ?? "Cultural"}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <div className="flex flex-wrap gap-2 text-xs text-white/90">
                        <span className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          {spotlightFestival.date}
                        </span>
                        {spotlightFestival.regions?.[0] && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur-sm">
                            <Compass className="w-3.5 h-3.5" />
                            {spotlightFestival.regions[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-white mb-2">
                        Festival Spotlight: {spotlightFestival.name}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed mb-4 line-clamp-4">
                        {spotlightFestival.description}
                      </p>
                      {spotlightFestival.traditions && spotlightFestival.traditions.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs uppercase tracking-wide text-slate-400">Signature Traditions</p>
                          <div className="flex flex-wrap gap-2">
                            {spotlightFestival.traditions.slice(0, 3).map((tradition, index) => (
                              <Badge
                                key={index}
                                className="bg-purple-500/15 text-purple-200 border-purple-500/20"
                              >
                                {tradition}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <Button
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                        onClick={() => setSelectedFestival(spotlightFestival)}
                      >
                        Dive into the Story
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={`border-slate-600 text-slate-300 hover:bg-slate-700 ${
                          favorites.includes(spotlightFestival.name)
                            ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                            : ""
                        }`}
                        onClick={() => toggleFavorite(spotlightFestival.name)}
                      >
                        <BookmarkPlus className="w-4 h-4 mr-2" />
                        {favorites.includes(spotlightFestival.name) ? "In Favorites" : "Save"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">Busiest Celebration Window</p>
                    <p className="text-2xl font-bold text-white mt-1">
                      {busiestMonth ? `${busiestMonth.month}` : "Seasonal insights"}
                    </p>
                    {busiestMonth && (
                      <p className="text-sm text-slate-400 mt-1">{busiestMonth.count} major festivals this month</p>
                    )}
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/30">
                    <Sun className="w-6 h-6 text-amber-300" />
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Use the quick analytics to jump into peak celebration months. Tap a month to focus your calendar filters instantly.
                  </p>
                  <div className="space-y-3">
                    {festivalAnalytics.topMonths.map(({ month, count }) => (
                      <button
                        key={month}
                        onClick={() => setSelectedMonth(month)}
                        className={`w-full text-left rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 transition-all duration-300 hover:border-purple-500/40 hover:bg-purple-500/10 ${
                          selectedMonth === month ? "border-purple-500/50 bg-purple-500/10" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between text-white">
                          <span className="font-medium">{month}</span>
                          <span className="text-sm text-slate-300">{count} festivals</span>
                        </div>
                        <div className="mt-2 h-2 bg-slate-700/70 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                            style={{ width: `${Math.max(12, (count / maxMonthlyCount) * 100)}%` }}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search and Filter Section */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
              {/* Search Bar */}
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Search festivals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-600/50 text-white placeholder:text-slate-400 focus:border-purple-500/50 focus:ring-purple-500/20"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Month Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-400" />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-slate-800/50 border border-slate-600/50 text-white rounded-lg px-4 py-2 focus:border-purple-500/50 focus:ring-purple-500/20 focus:outline-none"
                >
                  {MONTHS.map(month => (
                    <option key={month} value={month} className="bg-slate-800">
                      {month}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-slate-800/50 border border-slate-600/50 text-white rounded-lg px-4 py-2 focus:border-purple-500/50 focus:ring-purple-500/20 focus:outline-none"
                >
                  {FESTIVAL_CATEGORIES.map(category => (
                    <option key={category} value={category} className="bg-slate-800">
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Favorites Toggle */}
              <Button
                variant={showFavoritesOnly ? "default" : "outline"}
                size="sm"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`${
                  showFavoritesOnly 
                    ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white' 
                    : 'border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
                } transition-all duration-300`}
              >
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Favorites ({favorites.length})
              </Button>
            </div>

            {/* Results Counter */}
            <div className="text-center">
              <p className="text-slate-400 text-sm">
                Showing {filteredFestivals.length} of {festivals.length} festivals
                {searchTerm && <span> for "{searchTerm}"</span>}
                {selectedMonth !== "All" && <span> in {selectedMonth}</span>}
                {selectedCategory !== "All" && <span> in {selectedCategory} category</span>}
                {showFavoritesOnly && <span> from favorites</span>}
              </p>
            </div>
          </div>

          {/* Quick Month Navigation */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">Quick Month Navigation</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {MONTHS.slice(1).map(month => {
                const festivalCount = festivals.filter(f => 
                  f.date.toLowerCase().includes(month.toLowerCase())
                ).length;
                return (
                  <Button
                    key={month}
                    variant={selectedMonth === month ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedMonth(month)}
                    className={`${
                      selectedMonth === month 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                        : 'border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
                    } transition-all duration-300`}
                  >
                    {month.slice(0, 3)} ({festivalCount})
                  </Button>
                );
              })}
              <Button
                variant={selectedMonth === "All" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMonth("All")}
                className={`${
                  selectedMonth === "All" 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                    : 'border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
                } transition-all duration-300`}
              >
                All ({festivals.length})
              </Button>
            </div>
          </div>

          <div className="mb-12 grid lg:grid-cols-[2fr_1fr] gap-6">
            <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">Festival Journey</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Follow the cultural rhythm month-by-month and jump straight to the celebrations calling you next.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
                  <TrendingUp className="w-6 h-6 text-purple-200" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
                {festivalAnalytics.monthlyCounts.map(({ month, count }) => (
                  <div
                    key={month}
                    className={`rounded-2xl border px-4 py-4 bg-slate-900/60 transition-all duration-300 ${
                      selectedMonth === month ? "border-purple-500/50 shadow-purple-500/20 shadow-lg" : "border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between text-white">
                      <span className="font-semibold">{month.slice(0, 3)}</span>
                      <span className="text-sm text-slate-400">{count}</span>
                    </div>
                    <div className="h-2 mt-3 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${Math.max(8, (count / maxMonthlyCount) * 100)}%` }}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-3 w-full text-purple-200 hover:text-white hover:bg-purple-500/10"
                      onClick={() => setSelectedMonth(month)}
                    >
                      Explore {month}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">Celebration Themes</h3>
                  <p className="text-sm text-slate-400 mt-1">Discover the mix of festival genres represented this year.</p>
                </div>
                <div className="p-3 rounded-xl bg-blue-500/20 border border-blue-500/30">
                  <PieChart className="w-6 h-6 text-blue-200" />
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {categoryBreakdown.map(({ category, count }) => (
                  <div key={category} className="rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${
                          category === "Religious" ? "bg-yellow-400" :
                          category === "Harvest" ? "bg-green-400" :
                          category === "Regional" ? "bg-blue-400" :
                          category === "National" ? "bg-red-400" :
                          "bg-purple-400"
                        }`} />
                        <span className="font-medium">{category}</span>
                      </div>
                      <span className="text-sm text-slate-400">{count} festivals</span>
                    </div>
                    <div className="h-2 mt-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${((count ?? 0) / festivals.length) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {filteredFestivals.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="mb-6">
                  <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-white mb-2">No Festivals Found</h3>
                  <p className="text-slate-400">
                    Try adjusting your search terms or filters to find the festivals you're looking for.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSearchTerm("")}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    Clear Search
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedMonth("All")}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    All Months
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedCategory("All")}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    All Categories
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowFavoritesOnly(false)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    Show All Festivals
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFestivals.map((festival, index) => (
                <Card
                  key={index}
                  className="group overflow-hidden bg-gradient-to-br from-card to-card/50 border border-primary/20 hover:border-primary/50 shadow-lg hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => setSelectedFestival(festival)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-orange-500/10 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <img
                      src={festival.image}
                      alt={festival.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-20" />
                    
                    {/* Category Badge */}
                    {festival.category && (
                      <div className="absolute top-3 left-3 z-30">
                        <Badge className={`text-xs px-2 py-1 ${getCategoryBadgeStyle(festival.category)} backdrop-blur-sm shadow-lg border-0`}>
                          {festival.category}
                        </Badge>
                      </div>
                    )}
                    
                    {/* Favorite Badge */}
                    {favorites.includes(festival.name) && (
                      <div className="absolute top-3 right-12 z-30">
                        <div className="bg-red-500/20 backdrop-blur-sm rounded-full p-1.5 border border-red-500/30 shadow-lg">
                          <BookmarkPlus className="w-3 h-3 text-red-400" />
                        </div>
                      </div>
                    )}
                    
                    {/* Info Icon */}
                    <div className="absolute top-3 right-3 z-30">
                      <div className="bg-primary/20 backdrop-blur-sm rounded-full p-1.5 border border-primary/30 shadow-lg group-hover:bg-primary/30 transition-all duration-300">
                        <Info className="w-3 h-3 text-primary" />
                      </div>
                    </div>
                    
                    {/* Date Badge */}
                    <div className="absolute bottom-3 left-3 right-3 z-30">
                      <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-primary/20 shadow-lg">
                        <p className="text-xs font-medium text-foreground flex items-center">
                          <Calendar className="w-3 h-3 mr-1.5 text-primary" />
                          {festival.date}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">
                          {festival.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                          {festival.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-primary/10">
                        <div className="flex items-center text-primary text-xs font-medium">
                          <Sparkles className="w-3 h-3 mr-1" />
                          {festival.traditions?.length || 0} Traditions
                        </div>
                        <div className="flex items-center text-muted-foreground hover:text-primary transition-colors cursor-pointer group-hover:animate-pulse">
                          <span className="text-xs mr-1">Explore</span>
                          <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedFestival && (
        <Dialog open={!!selectedFestival} onOpenChange={() => setSelectedFestival(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-600/50 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-3 text-white">
                <div className="p-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30">
                  <Calendar className="w-6 h-6 text-purple-400" />
                </div>
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {selectedFestival.name}
                </span>
              </DialogTitle>
            </DialogHeader>
            
            <ScrollArea className="max-h-[70vh] pr-4">
              <div className="space-y-6">
                <div className="relative h-72 rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src={selectedFestival.image}
                    alt={selectedFestival.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-purple-900/30" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-lg font-semibold bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
                      {selectedFestival.date}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-slate-300 leading-relaxed text-lg">
                    {selectedFestival.description}
                  </p>
                </div>

                {selectedFestival.whyCelebrated && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-xl border border-red-500/20">
                    <h3 className="text-xl font-semibold flex items-center gap-3 text-white">
                      <div className="p-2 bg-red-500/20 rounded-full">
                        <Heart className="w-5 h-5 text-red-400" />
                      </div>
                      Why is it Celebrated?
                    </h3>
                    <p className="text-slate-300 leading-relaxed pl-11">
                      {selectedFestival.whyCelebrated}
                    </p>
                  </div>
                )}

                {selectedFestival.traditions && selectedFestival.traditions.length > 0 && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-xl border border-purple-500/20">
                    <h3 className="text-xl font-semibold flex items-center gap-3 text-white">
                      <div className="p-2 bg-purple-500/20 rounded-full">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                      </div>
                      Traditions & Customs
                    </h3>
                    <div className="grid gap-3 pl-11">
                      {selectedFestival.traditions.map((tradition, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mt-2 flex-shrink-0" />
                          <p className="text-slate-300 leading-relaxed">{tradition}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  {selectedFestival.duration && (
                    <div className="space-y-3 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20">
                      <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                        <Clock className="w-5 h-5 text-blue-400" />
                        Duration
                      </h3>
                      <Badge className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border-blue-500/30 text-sm">
                        {selectedFestival.duration}
                      </Badge>
                    </div>
                  )}

                  {selectedFestival.regions && selectedFestival.regions.length > 0 && (
                    <div className="space-y-3 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
                      <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                        <MapPin className="w-5 h-5 text-green-400" />
                        Celebrated In
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedFestival.regions.map((region, index) => (
                          <Badge key={index} className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-500/30 text-xs">
                            {region}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {selectedFestival.popularFoods && selectedFestival.popularFoods.length > 0 && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <div className="w-5 h-5 text-orange-400">🍽️</div>
                      Traditional Foods
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedFestival.popularFoods.map((food, index) => (
                        <Badge key={index} className="bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-300 border-orange-500/30">
                          {food}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedFestival.colors && selectedFestival.colors.length > 0 && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl border border-pink-500/20">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <div className="w-5 h-5 text-pink-400">🎨</div>
                      Festival Colors
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedFestival.colors.map((color, index) => (
                        <Badge key={index} className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border-pink-500/30">
                          {color}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedFestival.significance && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border border-yellow-500/20">
                    <h3 className="text-lg font-semibold flex items-center gap-3 text-white">
                      <div className="p-2 bg-yellow-500/20 rounded-full">
                        <Star className="w-5 h-5 text-yellow-400" />
                      </div>
                      Cultural Significance
                    </h3>
                    <p className="text-slate-300 leading-relaxed pl-11">
                      {selectedFestival.significance}
                    </p>
                  </div>
                )}

                <div className="flex justify-between items-center pt-6">
                  <div className="flex gap-3">
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => toggleFavorite(selectedFestival.name)}
                      className={`border-slate-600 hover:bg-slate-700 transition-all duration-300 ${
                        favorites.includes(selectedFestival.name) 
                          ? 'bg-red-500/20 text-red-400 border-red-500/30' 
                          : 'text-slate-300'
                      }`}
                    >
                      <BookmarkPlus className="w-4 h-4 mr-2" />
                      {favorites.includes(selectedFestival.name) ? 'Favorited' : 'Add to Favorites'}
                    </Button>
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => shareFestival(selectedFestival)}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Festival
                    </Button>
                  </div>
                  <Button 
                    onClick={() => setSelectedFestival(null)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      )}

      <Footer />
    </div>
  );
};

export default Festivals;
