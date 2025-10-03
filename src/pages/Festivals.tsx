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
import { Quest, FestivalBadge } from "@/types/game";
import { useNavigate } from "react-router-dom";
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
  TrendingUp,
  Tag,
  Palette,
  Utensils,
  Trophy,
  Flag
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
    image: "https://imgeng.jagran.com/images/2023/jan/makarsankrantikites1673591360257.jpg",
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
    image: "https://auxiliumcollege.ac.in/uploads/gallery/pongal-celebration-2023/4.jpg",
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
    image: "https://images.news9live.com/wp-content/uploads/2025/01/Lohri-wishes.jpg?w=802&enlarge=true",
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
    image: "https://www.jagranimages.com/images/2020/jan/basant1580272618401.jpg",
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
    image: "data:image/jpeg;base64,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",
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
    image: "https://cdn.pixabay.com/photo/2024/03/16/08/06/happy-holi-hai-8636532_1280.jpg",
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
    image: "https://images.moneycontrol.com/static-mcnews/2025/03/20250306052113_Chaitra-Navratri.png",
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
    image: "https://media.assettype.com/outlookindia/2024-04/e01dd8ed-09ab-4a1e-a8ab-31d99c9f4040/gudi_padwa.jpg?w=1200&amp;ar=40:21&amp;auto=format%2Ccompress&amp;ogImage=true&amp;mode=crop&amp;enlarge=true&amp;overlay=false&amp;overlay_position=bottom&amp;overlay_width=100",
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
    image: "https://www.seema.com/wp-content/uploads/2022/05/Ram-Navami2.jpg",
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
    image: "https://hanumanmandiradelaide.com.au/wp-content/uploads/2024/04/h01-1.jpg",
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
    image: "https://kj1bcdn.b-cdn.net/media/89209/baishakhi.jpg",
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
    image: "https://th.bing.com/th/id/R.e99d36414d5203c65ea08d2487c14f92?rik=GB1blORrDeycgA&riu=http%3a%2f%2findianastrologyguru.in%2fwp-content%2fuploads%2f2023%2f06%2fakshaya-tritiya.webp&ehk=mlg3AL%2bQoSYMoBtYW60%2f2zeAoD2sGqmScg6WsPJdcag%3d&risl=&pid=ImgRaw&r=0",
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
    image: "https://cdn.99pandit.com/images/blogsimg/Buddha-Purnima-1.webp",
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
    image: "https://www.financialexpress.com/wp-content/uploads/2021/07/rath-yatra.jpg",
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
    image: "https://as1.ftcdn.net/v2/jpg/07/97/78/54/1000_F_797785421_HW4IVycPoTtuP3RsibO9Q8yF2ztyflcJ.jpg",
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
    image: "https://as1.ftcdn.net/v2/jpg/07/97/78/54/1000_F_797785421_HW4IVycPoTtuP3RsibO9Q8yF2ztyflcJ.jpg",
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
    image: "https://tse4.mm.bing.net/th/id/OIP.DQ5cNnli-CgMIQl7eMnrxQHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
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
    image: "https://www.visittnt.com/blog/wp-content/uploads/2019/08/Ganesh-festival.jpg",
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
    image: "https://images.astroyogi.com/astroyogi2017/english/images/astrology/banner/festival-onam.webp",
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
    image: "https://tse4.mm.bing.net/th/id/OIP.8XDf2EmxRN8ZuJQMupz6MAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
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
    image: "https://img-cdn.publive.online/fit-in/1200x675/odishatv/media/media_files/2025/09/29/durga-puja-2025-bundelkhands-shivani-dham-inspires-jaw-dropping-replica-in-kolkata-2025-09-29-15-54-47.jpg",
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
    image: "https://tse1.mm.bing.net/th/id/OIP.daIC5i9QNEoNeiSMB1tHcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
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
    image: "https://images.squarespace-cdn.com/content/v1/5b4e8a4b12b13f70b2122801/1571282741344-C4WPSMYH75XV6PKIDSQJ/KARVACHAUTH2.jpg",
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
    image: "https://static.tnn.in/photo/msid-94777187,updatedat-1665465849976,width-1280,height-720,resizemode-75/94777187.jpg",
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
    image: "https://i.timesnowhindi.com/stories/Govardhan_Puja_0.jpg",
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
    image: "https://img.freepik.com/premium-vector/happy-bhai-dooj-indian-festival-celebration-sister-pray-brother-protection-greeting-card-design_981400-212.jpg?w=2000",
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
    image: "https://images.ganeshaspeaks.com/Content-OtherImages/gita-jayanti-21-750.webp",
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
    image: "https://miro.medium.com/v2/resize:fit:1200/1*rwXrkO2gTD9nfnGhUQdSQw.jpeg",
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
  const navigate = useNavigate();
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Game state
  const [availableQuests, setAvailableQuests] = useState<Quest[]>([]);
  const [userLevel, setUserLevel] = useState(1);
  const [collectedBadges, setCollectedBadges] = useState<FestivalBadge[]>([]);
  const [showQuestDialog, setShowQuestDialog] = useState(false);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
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
      
      setAvailableQuests(quests.filter(q => q.type === 'festival'));
      setUserLevel(profile.level);
      setCollectedBadges(collection.festivalBadges);
    } catch (error) {
      console.error('Failed to load game data:', error);
    }
  };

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

  // Game functions
  const collectFestivalBadge = async (festival: Festival) => {
    try {
      const currentYear = new Date().getFullYear();
      const isCollected = await CollectionService.addFestivalBadge(userId, {
        festivalName: festival.name,
        year: currentYear,
        region: festival.regions?.[0] || "India",
        badgeIcon: "🎉",
        requirements: `Participate in ${festival.name} celebration`
      });

      if (isCollected) {
        await loadGameData(); // Refresh game data
        toast({
          title: "Festival Badge Earned! 🎉",
          description: `You've earned the ${festival.name} badge! +75 XP gained.`,
        });

        // Award XP for collecting badge
        await CharacterService.awardXP(userId, 75, 'arts');
      } else {
        toast({
          title: "Badge Already Earned",
          description: `You already have the ${festival.name} badge in your collection.`,
        });
      }
    } catch (error) {
      toast({
        title: "Collection Failed",
        description: "Failed to collect festival badge. Please try again.",
        variant: "destructive"
      });
    }
  };

  const startFestivalQuest = async (festival: Festival) => {
    try {
      // Find relevant quest for this festival
      const festivalQuest = availableQuests.find(q => 
        q.title.toLowerCase().includes(festival.name.toLowerCase()) ||
        q.description.toLowerCase().includes(festival.name.toLowerCase())
      ) || availableQuests.find(q => q.type === 'festival');

      if (festivalQuest) {
        const started = await QuestService.startQuest(userId, festivalQuest.id);
        if (started) {
          setActiveQuest(festivalQuest);
          setShowQuestDialog(true);
          toast({
            title: "Festival Quest Started! 🎊",
            description: `You've started the "${festivalQuest.title}" quest!`,
          });
        }
      } else {
        toast({
          title: "No Festival Quests Available",
          description: "Complete other quests to unlock more festival celebrations!",
        });
      }
    } catch (error) {
      toast({
        title: "Quest Failed",
        description: "Failed to start festival quest. Please try again.",
        variant: "destructive"
      });
    }
  };

  const participateInFestival = async (festival: Festival) => {
    // Award XP for participation
    await CharacterService.awardXP(userId, 40, 'arts');
    
    // Check for quest progress
    const activeQuests = await QuestService.getActiveQuests(userId);
    for (const quest of activeQuests) {
      if (quest.requirements && quest.requirements.some(req => 
        req.includes('festival') && req.includes(festival.name)
      )) {
        await QuestService.updateQuestProgress(userId, quest.id, quest.progress + 30);
      }
    }

    toast({
      title: "Festival Participation! 🎉",
      description: `You've joined the ${festival.name} celebration! +40 XP earned.`,
    });

    // Open festival details
    setSelectedFestival(festival);
  };

  const isBadgeCollected = (festivalName: string) => {
    return collectedBadges.some(badge => badge.festivalName === festivalName);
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
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6 animate-fade-in-up delay-200 leading-relaxed">
            Experience the <span className="text-primary font-semibold">colors, traditions, and joy</span> of India's diverse cultural celebrations. From 
            <span className="text-orange-500 font-semibold"> harvest festivals</span> to <span className="text-green-600 font-semibold">religious celebrations</span>, discover the rich tapestry of Indian heritage throughout the year.
          </p>

          {/* Game Progress Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8 animate-fade-in-up delay-300">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full border border-blue-200">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold">Level {userLevel}</span>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full border border-purple-200">
              <PartyPopper className="w-4 h-4" />
              <span className="font-semibold">{collectedBadges.length} Badges</span>
            </div>
            
            {availableQuests.length > 0 && (
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
                <Compass className="w-4 h-4" />
                <span className="font-semibold">{availableQuests.length} Festival Quests</span>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up delay-300">
            <Button 
              size="lg" 
              className="relative overflow-hidden bg-gradient-to-r from-primary via-primary/90 to-orange-500 hover:from-primary/90 hover:via-primary/80 hover:to-orange-600 shadow-lg hover:shadow-2xl hover:shadow-primary/25 transform hover:scale-105 transition-all duration-300 group px-8 py-3"
              onClick={() => {
                const element = document.getElementById('festivals-grid');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <div className="relative flex items-center gap-2">
                <PartyPopper className="w-5 h-5 group-hover:animate-bounce" />
                <span className="font-semibold">Explore Festivals</span>
                <Compass className="w-4 h-4 group-hover:animate-spin" />
              </div>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="relative overflow-hidden border-2 border-primary/30 hover:border-primary/60 hover:bg-primary/10 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group backdrop-blur-sm px-8 py-3"
              onClick={() => {
                toast({
                  title: "🎊 Festival Calendar Coming Soon!",
                  description: "Interactive calendar to plan your festival experiences with AR previews.",
                });
              }}
            >
              <div className="relative flex items-center gap-2">
                <Calendar className="w-5 h-5 group-hover:animate-pulse" />
                <span className="font-semibold">View Calendar</span>
                <Eye className="w-4 h-4 group-hover:animate-pulse" />
              </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {/* Stat Card Template */}
            <div aria-label={`Total festivals catalogued: ${festivals.length}`} className="group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-slate-800/80 via-slate-800/70 to-slate-900/80 border border-slate-600/50 hover:border-primary/60 shadow-xl hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-xl transition-all duration-500">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.25),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(249,115,22,0.25),transparent_55%)]" />
              <div className="relative flex items-start gap-5">
                <div className="relative">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/30 to-fuchsia-500/20 border border-purple-400/30 shadow-inner shadow-purple-900/40 ring-1 ring-white/10 group-hover:scale-110 group-hover:shadow-purple-500/40 transition-all duration-500">
                    <PartyPopper className="w-7 h-7 text-purple-200 drop-shadow" />
                    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-60 blur-xl bg-gradient-to-br from-purple-500/40 to-fuchsia-500/30 transition-opacity duration-500" />
                  </div>
                </div>
                <div className="flex-1 relative">
                  <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 group-hover:text-slate-300 transition-colors">Festivals Catalogued</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent drop-shadow-sm">{festivals.length}</p>
                    <span className="text-xs text-primary/70 font-medium translate-y-1">total</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">Spanning every season and region across India</p>
                  <div className="mt-3 h-1 rounded-full bg-slate-700/70 overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 group-hover:animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            <div aria-label={`Distinct celebration styles: ${uniqueCategoriesCount}`} className="group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-slate-800/80 via-slate-800/70 to-slate-900/80 border border-slate-600/50 hover:border-blue-500/60 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 backdrop-blur-xl transition-all duration-500">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_35%_25%,rgba(59,130,246,0.35),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(29,78,216,0.35),transparent_55%)]" />
              <div className="relative flex items-start gap-5">
                <div className="relative">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-500/20 border border-blue-400/30 shadow-inner shadow-blue-900/40 ring-1 ring-white/10 group-hover:scale-110 group-hover:shadow-blue-500/40 transition-all duration-500">
                    <PieChart className="w-7 h-7 text-blue-200 drop-shadow" />
                    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-60 blur-xl bg-gradient-to-br from-blue-500/40 to-cyan-500/30 transition-opacity duration-500" />
                  </div>
                </div>
                <div className="flex-1 relative">
                  <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 group-hover:text-slate-300 transition-colors">Celebration Styles</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent drop-shadow-sm">{uniqueCategoriesCount}</p>
                    <span className="text-xs text-blue-400/70 font-medium translate-y-1">types</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">Religious, harvest, regional, national, and cultural highlights</p>
                  <div className="mt-3 h-1 rounded-full bg-slate-700/70 overflow-hidden">
                    <div className="h-full w-2/3 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-300 group-hover:animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            <div aria-label={`Total traditions documented: ${festivalAnalytics.totalTraditions}`} className="group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-slate-800/80 via-slate-800/70 to-slate-900/80 border border-slate-600/50 hover:border-amber-500/60 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 backdrop-blur-xl transition-all duration-500">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_30%_25%,rgba(245,158,11,0.35),transparent_60%),radial-gradient(circle_at_85%_70%,rgba(217,119,6,0.35),transparent_55%)]" />
              <div className="relative flex items-start gap-5">
                <div className="relative">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/30 to-orange-500/20 border border-amber-400/30 shadow-inner shadow-amber-900/40 ring-1 ring-white/10 group-hover:scale-110 group-hover:shadow-amber-500/40 transition-all duration-500">
                    <Sparkles className="w-7 h-7 text-amber-200 drop-shadow" />
                    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-60 blur-xl bg-gradient-to-br from-amber-500/40 to-orange-500/30 transition-opacity duration-500" />
                  </div>
                </div>
                <div className="flex-1 relative">
                  <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 group-hover:text-slate-300 transition-colors">Traditions Documented</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent drop-shadow-sm">{festivalAnalytics.totalTraditions}</p>
                    <span className="text-xs text-amber-400/70 font-medium translate-y-1">rituals</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">Avg {averageTraditions}+ per celebration</p>
                  <div className="mt-3 h-1 rounded-full bg-slate-700/70 overflow-hidden">
                    <div className="h-full w-4/5 bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400 group-hover:animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            <div aria-label={`Saved favorite festivals: ${favorites.length}`} className="group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-slate-800/80 via-slate-800/70 to-slate-900/80 border border-slate-600/50 hover:border-rose-500/60 shadow-xl hover:shadow-2xl hover:shadow-rose-500/10 backdrop-blur-xl transition-all duration-500">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_25%_30%,rgba(244,63,94,0.35),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(190,18,60,0.35),transparent_55%)]" />
              <div className="relative flex items-start gap-5">
                <div className="relative">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-500/30 to-pink-500/20 border border-rose-400/30 shadow-inner shadow-rose-900/40 ring-1 ring-white/10 group-hover:scale-110 group-hover:shadow-rose-500/40 transition-all duration-500">
                    <Heart className="w-7 h-7 text-rose-200 drop-shadow" />
                    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-60 blur-xl bg-gradient-to-br from-rose-500/40 to-pink-500/30 transition-opacity duration-500" />
                  </div>
                </div>
                <div className="flex-1 relative">
                  <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 group-hover:text-slate-300 transition-colors">Your Saved Favorites</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent drop-shadow-sm">{favorites.length}</p>
                    <span className="text-xs text-rose-400/70 font-medium translate-y-1">saved</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">Keep track of the festivals that inspire you</p>
                  <div className="mt-3 h-1 rounded-full bg-slate-700/70 overflow-hidden">
                    <div className="h-full w-1/3 bg-gradient-to-r from-rose-400 via-pink-400 to-fuchsia-400 group-hover:animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter Section */}
          <div className="mb-12 relative overflow-hidden rounded-3xl p-8 transition-all duration-500 group">
            {/* Layered background for blended glass effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-xl" />
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.5),transparent_60%),radial-gradient(circle_at_75%_65%,rgba(249,115,22,0.4),transparent_55%)]" />
            <div className="absolute inset-0 ring-1 ring-white/5 rounded-3xl" />
            <div className="absolute inset-px rounded-[calc(theme(borderRadius.3xl)-1px)] bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent" />
            <div className="absolute -top-32 -right-32 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="absolute -bottom-32 -left-10 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700 delay-150" />

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-xl w-full">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/80 group-focus-within:text-primary">
                  <Search className="w-5 h-5" />
                </div>
                <Input
                  placeholder="Search festivals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-14 h-14 rounded-2xl bg-gradient-to-r from-slate-900/70 to-slate-800/60 border border-slate-600/60 focus:border-primary/70 focus:ring-2 focus:ring-primary/20 text-slate-100 placeholder:text-slate-400 shadow-inner shadow-black/40 ring-1 ring-black/30 backdrop-blur-md transition-all duration-300 hover:bg-slate-900/80"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors duration-200 p-1.5 rounded-full hover:bg-primary/20 bg-slate-700/60 border border-white/10 backdrop-blur"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filter Controls */}
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                {/* Month Filter */}
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/25 to-orange-500/25 border border-primary/40 shadow-md">
                    <Filter className="w-5 h-5 text-white drop-shadow" />
                  </div>
                  <div className="relative">
                    <select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                      className="peer h-14 pr-10 bg-gradient-to-r from-slate-900/70 to-slate-800/60 border border-slate-600/60 focus:border-primary/70 focus:ring-2 focus:ring-primary/20 text-slate-100 rounded-2xl px-5 py-2 shadow-inner shadow-black/40 backdrop-blur-md transition-all duration-300 hover:bg-slate-900/80 cursor-pointer min-w-[150px] font-medium appearance-none"
                    >
                      {MONTHS.map(month => (
                        <option key={month} value={month} className="bg-slate-900 text-slate-100">
                          {month}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 peer-focus:text-primary transition-colors">
                      ▾
                    </div>
                  </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-3">
                  <span className="text-slate-300 text-xs tracking-wide uppercase font-semibold">Category</span>
                  <div className="relative">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="peer h-14 pr-10 bg-gradient-to-r from-slate-900/70 to-slate-800/60 border border-slate-600/60 focus:border-primary/70 focus:ring-2 focus:ring-primary/20 text-slate-100 rounded-2xl px-5 py-2 shadow-inner shadow-black/40 backdrop-blur-md transition-all duration-300 hover:bg-slate-900/80 cursor-pointer min-w-[150px] font-medium appearance-none"
                    >
                      {FESTIVAL_CATEGORIES.map(category => (
                        <option key={category} value={category} className="bg-slate-900 text-slate-100">
                          {category}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 peer-focus:text-primary transition-colors">
                      ▾
                    </div>
                  </div>
                </div>

                {/* Favorites Toggle */}
                <Button
                  variant={showFavoritesOnly ? "default" : "outline"}
                  size="lg"
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className={`relative h-14 px-8 rounded-2xl font-semibold overflow-hidden transition-all duration-500 group/fav ${
                    showFavoritesOnly 
                      ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 text-white shadow-lg shadow-rose-500/30 ring-1 ring-white/10' 
                      : 'bg-gradient-to-r from-slate-900/70 to-slate-800/60 border border-slate-600/60 text-slate-100 hover:border-primary/70 hover:shadow-lg hover:shadow-primary/30'
                  }`}
                >
                  <div className={`absolute inset-0 opacity-0 group-hover/fav:opacity-100 transition-opacity duration-500 ${showFavoritesOnly ? 'bg-white/10' : 'bg-primary/5'}`} />
                  <span className="relative flex items-center">
                    <BookmarkPlus className="w-5 h-5 mr-2 drop-shadow" />
                    Favorites ({favorites.length})
                  </span>
                </Button>
              </div>
            </div>

            {/* Results Counter & Status */}
            <div className="relative z-10 mt-10">
              <div className="mx-auto max-w-3xl">
                <div className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-slate-900/70 to-slate-800/60 border border-slate-600/50 shadow-inner shadow-black/40 backdrop-blur-md">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-primary to-orange-500 rounded-full animate-pulse shadow-md" />
                  <p className="text-slate-300 text-sm font-medium text-center leading-relaxed">
                    Showing <span className="text-primary font-bold">{filteredFestivals.length}</span> of <span className="text-white font-bold">{festivals.length}</span> festivals
                    {searchTerm && <span className="text-primary font-semibold"> matching "{searchTerm}"</span>}
                    {selectedMonth !== "All" && <span className="text-orange-400 font-semibold"> in {selectedMonth}</span>}
                    {selectedCategory !== "All" && <span className="text-green-400 font-semibold"> in {selectedCategory} category</span>}
                    {showFavoritesOnly && <span className="text-rose-400 font-semibold"> from your favorites</span>}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12 grid lg:grid-cols-[2fr_1fr] gap-8">
            {/* Festival Journey Section */}
            <div className="bg-gradient-to-br from-card to-card/50 border border-primary/20 hover:border-primary/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm transition-all duration-500 group">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-orange-500/20 backdrop-blur-sm border border-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 animate-fade-in shadow-lg">
                    <Calendar className="w-4 h-4" />
                    Monthly Explorer
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    Festival Journey
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Navigate through India's cultural calendar. Click any month to discover its unique celebrations and traditions.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-orange-500/20 border border-primary/30 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <TrendingUp className="w-8 h-8 text-primary group-hover:animate-pulse" />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {festivalAnalytics.monthlyCounts.map(({ month, count }, index) => (
                  <div
                    key={month}
                    className={`group relative overflow-hidden rounded-xl border bg-gradient-to-br from-card to-card/80 p-5 transition-all duration-500 hover:scale-105 hover:-translate-y-1 cursor-pointer animate-fade-in-up ${
                      selectedMonth === month 
                        ? "border-primary/50 shadow-xl shadow-primary/20 bg-gradient-to-br from-primary/10 to-orange-500/10" 
                        : "border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => setSelectedMonth(month)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          {month}
                        </div>
                        <div className="text-2xl font-bold text-primary">
                          {count}
                        </div>
                      </div>
                      
                      <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-orange-500 transition-all duration-700 group-hover:from-primary/80 group-hover:to-orange-500/80"
                          style={{ width: `${Math.max(15, (count / maxMonthlyCount) * 100)}%` }}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{count} festival{count !== 1 ? 's' : ''}</span>
                        <div className="flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-xs mr-1">Explore</span>
                          <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Celebration Themes Section */}
            <div className="bg-gradient-to-br from-card to-card/50 border border-primary/20 hover:border-primary/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm transition-all duration-500 group">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-sm border border-green-500/20 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-4 animate-fade-in shadow-lg">
                    <Tag className="w-4 h-4" />
                    Categories
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    Festival Themes
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Explore the diverse categories of Indian celebrations from religious to regional traditions.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-green-500/30 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <PieChart className="w-8 h-8 text-green-600 group-hover:animate-spin" />
                </div>
              </div>
              
              <div className="space-y-4">
                {categoryBreakdown.map(({ category, count }, index) => (
                  <div 
                    key={category} 
                    className="group relative overflow-hidden rounded-xl border border-primary/20 hover:border-primary/40 bg-gradient-to-r from-card to-card/80 p-5 transition-all duration-500 hover:scale-105 hover:-translate-y-1 cursor-pointer animate-fade-in-up backdrop-blur-sm hover:shadow-lg hover:shadow-primary/10"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full shadow-lg ${
                            category === "Religious" ? "bg-gradient-to-r from-yellow-400 to-orange-500" :
                            category === "Harvest" ? "bg-gradient-to-r from-green-400 to-emerald-500" :
                            category === "Regional" ? "bg-gradient-to-r from-blue-400 to-cyan-500" :
                            category === "National" ? "bg-gradient-to-r from-red-400 to-pink-500" :
                            "bg-gradient-to-r from-purple-400 to-violet-500"
                          }`} />
                          <span className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                            {category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{count} festival{count !== 1 ? 's' : ''}</span>
                          <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </div>
                      
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-700 ${
                            category === "Religious" ? "bg-gradient-to-r from-yellow-400 to-orange-500" :
                            category === "Harvest" ? "bg-gradient-to-r from-green-400 to-emerald-500" :
                            category === "Regional" ? "bg-gradient-to-r from-blue-400 to-cyan-500" :
                            category === "National" ? "bg-gradient-to-r from-red-400 to-pink-500" :
                            "bg-gradient-to-r from-purple-400 to-violet-500"
                          }`}
                          style={{ width: `${Math.max(10, ((count ?? 0) / festivals.length) * 100)}%` }}
                        />
                      </div>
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
                    
                    {/* Enhanced Favorite Badge */}
                    {favorites.includes(festival.name) && (
                      <div className="absolute top-3 right-12 z-30">
                        <div className="bg-gradient-to-r from-red-500/30 to-pink-500/20 backdrop-blur-sm rounded-full p-2 border border-red-500/40 shadow-lg animate-pulse">
                          <Heart className="w-3 h-3 text-red-400 fill-current" />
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
                      
                      {/* Enhanced Game Progress Indicators */}
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          {isBadgeCollected(festival.name) && (
                            <div className="flex items-center gap-1 text-green-600 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20">
                              <Trophy className="w-3 h-3 fill-current" />
                              <span className="font-medium">Badge Earned</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-blue-600 bg-blue-500/10 px-2 py-1 rounded-full border border-blue-500/20">
                            <Sparkles className="w-3 h-3" />
                            <span className="font-medium">+75 XP</span>
                          </div>
                        </div>
                        {festival.category && (
                          <div className="flex items-center gap-1 text-purple-600">
                            {festival.category === "Religious" && <Heart className="w-3 h-3" />}
                            {festival.category === "Harvest" && <Utensils className="w-3 h-3" />}
                            {festival.category === "Regional" && <MapPin className="w-3 h-3" />}
                            {festival.category === "National" && <Flag className="w-3 h-3" />}
                            {festival.category === "Cultural" && <Palette className="w-3 h-3" />}
                          </div>
                        )}
                      </div>

                      {/* Enhanced Game Action Buttons */}
                      <div className="space-y-3 pt-3">
                        <Button
                          className="w-full relative overflow-hidden bg-gradient-to-r from-primary via-primary/90 to-orange-500 hover:from-primary/90 hover:via-primary/80 hover:to-orange-600 text-white text-sm font-semibold py-2.5 shadow-md hover:shadow-lg transition-all duration-300 group"
                          onClick={(e) => {
                            e.stopPropagation();
                            participateInFestival(festival);
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                          <div className="relative flex items-center justify-center gap-2">
                            <PartyPopper className="w-4 h-4 group-hover:animate-bounce" />
                            <span>Join Celebration</span>
                            <Sparkles className="w-3 h-3 group-hover:animate-pulse" />
                          </div>
                        </Button>
                        
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className={`flex-1 text-xs font-medium transition-all duration-300 ${
                              isBadgeCollected(festival.name) 
                                ? 'bg-green-500/10 border-green-500/30 text-green-600 hover:bg-green-500/20' 
                                : 'border-primary/30 hover:border-primary/50 hover:bg-primary/10'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              collectFestivalBadge(festival);
                            }}
                            disabled={isBadgeCollected(festival.name)}
                          >
                            {isBadgeCollected(festival.name) ? (
                              <>
                                <Trophy className="w-3 h-3 mr-1" />
                                Earned
                              </>
                            ) : (
                              <>
                                <Gift className="w-3 h-3 mr-1" />
                                Earn Badge
                              </>
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-xs font-medium border-orange-500/30 hover:border-orange-500/50 hover:bg-orange-500/10 text-orange-600 transition-all duration-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              startFestivalQuest(festival);
                            }}
                          >
                            <Compass className="w-3 h-3 mr-1" />
                            Start Quest
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-primary/10">
                        <div className="flex items-center text-primary text-xs font-medium">
                          <Sparkles className="w-3 h-3 mr-1" />
                          {festival.traditions?.length || 0} Traditions
                        </div>
                        <div className="flex items-center text-muted-foreground hover:text-primary transition-colors cursor-pointer group-hover:animate-pulse">
                          <span className="text-xs mr-1">Details</span>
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
                    <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                      <div className="p-2 bg-orange-500/20 rounded-full">
                        <Utensils className="w-5 h-5 text-orange-400" />
                      </div>
                      Traditional Delicacies
                    </h3>
                    <div className="flex flex-wrap gap-2 pl-11">
                      {selectedFestival.popularFoods.map((food, index) => (
                        <Badge key={index} className="bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-300 border-orange-500/30 hover:scale-105 transition-transform duration-200 cursor-pointer">
                          {food}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedFestival.colors && selectedFestival.colors.length > 0 && (
                  <div className="space-y-4 p-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl border border-pink-500/20">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                      <div className="p-2 bg-pink-500/20 rounded-full">
                        <Palette className="w-5 h-5 text-pink-400" />
                      </div>
                      Festival Colors
                    </h3>
                    <div className="flex flex-wrap gap-2 pl-11">
                      {selectedFestival.colors.map((color, index) => (
                        <Badge key={index} className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border-pink-500/30 hover:scale-105 transition-transform duration-200 cursor-pointer">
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

      {/* Quest Dialog */}
      <Dialog open={showQuestDialog} onOpenChange={setShowQuestDialog}>
        <DialogContent className="max-w-md">
          {activeQuest && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <PartyPopper className="w-5 h-5 text-purple-600" />
                  Festival Quest Started!
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{activeQuest.title}</h3>
                  <p className="text-muted-foreground">{activeQuest.description}</p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Quest Objectives:</h4>
                  <ul className="space-y-1 text-sm">
                    {activeQuest.requirements && activeQuest.requirements.map((req, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-semibold">
                    Rewards: {activeQuest.rewards.find(r => r.type === 'xp')?.value || 150} XP
                  </span>
                  {activeQuest.rewards.filter(r => r.type !== 'xp').length > 0 && (
                    <span> + Festival Badge</span>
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
                    <Compass className="w-4 h-4 mr-2" />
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

export default Festivals;
