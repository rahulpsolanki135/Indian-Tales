import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  Star,
  Info,
  Sparkles,
  Search,
  Filter,
  X,
  Share2,
  BookmarkPlus,
  PartyPopper,
  PieChart,
  TrendingUp,
  Sun,
  Compass,
  ArrowRight
} from "lucide-react";
import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";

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
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const FESTIVAL_CATEGORIES: Array<"All" | NonNullable<Festival["category"]>> = [
  "All",
  "Religious",
  "Harvest",
  "Regional",
  "National",
  "Cultural"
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

const festivals: Festival[] = [
  // JANUARY FESTIVALS
  {
    name: "Makar Sankranti",
    date: "January 14",
    image: "https://imgeng.jagran.com/images/2023/jan/makarsankrantikites1673591360257.jpg",
    description: "Harvest festival marking the transition of the sun into Capricorn.",
    category: "Harvest",
    whyCelebrated: "Makar Sankranti marks the end of winter solstice and the beginning of longer days. It celebrates the harvest season and honors the Sun God (Surya). The festival signifies the movement of the sun into the northern hemisphere, bringing warmth and prosperity.",
    traditions: [
      "Flying colorful kites in the sky",
      "Taking holy dips in sacred rivers",
      "Preparing and sharing tilgul (sesame and jaggery sweets)",
      "Lighting bonfires and dancing around them",
      "Exchanging gifts and sweets with neighbors"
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
    whyCelebrated: "Pongal celebrates the harvest season and honors the Sun God, cattle, and nature's abundance. It marks the end of winter solstice and the beginning of the sun's journey northward. The festival expresses gratitude to nature, the sun, and farm animals for a bountiful harvest.",
    traditions: [
      "Cooking Pongal (sweet rice dish) in clay pots",
      "Decorating homes with kolam (rangoli) designs",
      "Honoring cattle by decorating them with garlands",
      "Flying colorful kites and traditional games",
      "Exchanging sugarcane and turmeric plants as gifts"
    ],
    regions: ["Tamil Nadu", "Puducherry", "Sri Lanka", "Malaysia", "Singapore"],
    significance: "The festival celebrates the relationship between humans, nature, and agriculture.",
    duration: "4 days",
    popularFoods: ["Sweet Pongal", "Ven Pongal", "Sugarcane", "Jaggery", "Coconut"],
    colors: ["Yellow", "Green", "Red", "Orange"]
  },
  {
    name: "Vasant Panchami",
    date: "January/February",
    image: "https://www.jagranimages.com/images/2020/jan/basant1580272618401.jpg",
    description: "Goddess Saraswati worship marking arrival of spring and knowledge.",
    whyCelebrated: "Vasant Panchami celebrates the arrival of spring season and honors Goddess Saraswati, the deity of knowledge, music, arts, and wisdom. It marks the preparation for spring and is considered auspicious for starting education and artistic endeavors.",
    traditions: [
      "Worshipping Goddess Saraswati with yellow flowers",
      "Wearing yellow clothes and eating yellow foods",
      "Flying kites in vibrant yellow color",
      "Placing books and musical instruments before the goddess",
      "Children learning their first letters (Akshar-Abhyasam)"
    ],
    regions: ["All over India", "Nepal", "Particularly popular in North India"],
    significance: "The festival celebrates knowledge, learning, and the divine feminine energy of wisdom.",
    duration: "1 day",
    popularFoods: ["Yellow rice", "Kesari halwa", "Yellow sweets", "Saffron dishes"],
    colors: ["Yellow", "Mustard", "Golden", "Saffron"]
  },
  // FEBRUARY FESTIVALS
  {
    name: "Shivaji Jayanti",
    date: "February 19",
    image: "https://menafn.com/updates/pr/2024-02/18/LM_086b1image_story.jpg",
    description: "Birth anniversary of Chhatrapati Shivaji Maharaj, celebrated in Maharashtra.",
    whyCelebrated: "Shivaji Jayanti commemorates the birth of Chhatrapati Shivaji Maharaj, the great Maratha warrior king who established the Maratha Empire. The day honors his legacy of courage, good governance, religious tolerance, and protection of Hindu dharma and culture.",
    traditions: [
      "Grand processions with Shivaji's portraits and statues",
      "Cultural programs showcasing Maratha history",
      "Reciting stories of Shivaji's bravery and valor",
      "Traditional Maharashtrian folk dances and music",
      "Garlanding statues and paying homage at forts"
    ],
    regions: ["Maharashtra", "Karnataka", "Goa", "Parts of Madhya Pradesh"],
    significance: "The festival celebrates Indian history, valor, and the spirit of independence.",
    duration: "1 day",
    popularFoods: ["Puran Poli", "Modak", "Maharashtrian thali", "Misal Pav"],
    colors: ["Saffron", "Green", "Orange", "Red"]
  },
  {
    name: "Mahashivratri",
    date: "February/March",
    image: "data:image/jpeg;base64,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",
    description: "Night dedicated to Lord Shiva with fasting and prayers.",
    whyCelebrated: "Mahashivratri celebrates the marriage of Lord Shiva and Goddess Parvati, and commemorates the night when Shiva performed the Tandava dance of creation, preservation, and destruction. Devotees believe that sincere worship on this night leads to moksha (liberation).",
    traditions: [
      "Observing fast throughout the day and night",
      "Offering Bilva leaves, milk, and honey to Shiva Lingam",
      "Chanting 'Om Namah Shivaya' and reciting Shiva mantras",
      "Staying awake all night in prayer and meditation",
      "Visiting Shiva temples and performing abhishek"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Trinidad"],
    significance: "The festival represents spiritual awakening and the triumph of light over darkness.",
    duration: "1 night and day",
    popularFoods: ["Fruits", "Milk", "Thandai", "Sabudana dishes", "Fasting foods"],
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
    whyCelebrated: "Chaitra Navratri marks the beginning of the Hindu New Year and celebrates the nine forms of Goddess Durga. It commemorates the victory of good over evil and seeks blessings for prosperity, health, and spiritual growth in the new year.",
    traditions: [
      "Daily worship of nine forms of Goddess Durga",
      "Observing fasts and eating sattvic food",
      "Reciting Durga Saptashati and devotional songs",
      "Setting up kalash (sacred pot) and maintaining it for nine days",
      "Performing Kanya Pujan on the final day"
    ],
    regions: ["North India", "Gujarat", "Rajasthan", "Madhya Pradesh", "Maharashtra"],
    significance: "The festival celebrates new beginnings and divine feminine power.",
    duration: "9 days",
    popularFoods: ["Sabudana khichdi", "Kuttu flour dishes", "Fruits", "Milk products", "Rock salt preparations"],
    colors: ["Red", "Yellow", "Green", "Orange", "White", "Royal Blue", "Pink", "Sky Blue", "Violet"]
  },
  {
    name: "Gudi Padwa",
    date: "March/April",
    image: "https://media.assettype.com/outlookindia/2024-04/e01dd8ed-09ab-4a1e-a8ab-31d99c9f4040/gudi_padwa.jpg?w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100",
    description: "New Year festival of Maharashtra celebrated with gudis and feasts.",
    whyCelebrated: "Gudi Padwa celebrates the Marathi New Year and marks the beginning of spring season. It commemorates the victory of King Shalivahana over enemies and the establishment of the Shalivahana era. The Gudi symbolizes victory and prosperity.",
    traditions: [
      "Erecting colorful Gudi flags outside homes",
      "Decorating homes with mango leaves and marigold flowers",
      "Preparing traditional Maharashtrian feast",
      "Wearing new clothes and exchanging gifts",
      "Reading Panchang (almanac) for the new year predictions"
    ],
    regions: ["Maharashtra", "Goa", "Karnataka", "Andhra Pradesh"],
    significance: "The festival celebrates new beginnings, prosperity, and cultural heritage.",
    duration: "1 day",
    popularFoods: ["Puran Poli", "Shrikhand", "Aamras", "Poori", "Traditional sweets"],
    colors: ["Yellow", "Red", "Green", "Saffron"]
  },
  // APRIL FESTIVALS
  {
    name: "Rama Navami",
    date: "April",
    image: "https://www.seema.com/wp-content/uploads/2022/05/Ram-Navami2.jpg",
    description: "Celebration of Lord Rama's birth.",
    whyCelebrated: "Rama Navami celebrates the birth of Lord Rama, the seventh avatar of Lord Vishnu and the hero of the epic Ramayana. The festival honors his ideals of righteousness, duty, and devotion, and celebrates the victory of good over evil as depicted in his life story.",
    traditions: [
      "Reading and reciting Ramayana in temples and homes",
      "Organizing processions with Rama's idol",
      "Singing bhajans and devotional songs",
      "Decorating Rama temples with flowers and lights",
      "Performing charity and feeding the poor"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Particularly popular in North India"],
    significance: "The festival celebrates dharma, righteousness, and the ideal of perfect living.",
    duration: "1 day",
    popularFoods: ["Panakam (jaggery drink)", "Kosambari", "Payasam", "Fruits", "Vegetarian feast"],
    colors: ["Yellow", "Red", "Orange", "Green"]
  },
  {
    name: "Hanuman Jayanti",
    date: "April",
    image: "https://hanumanmandiradelaide.com.au/wp-content/uploads/2024/04/h01-1.jpg",
    description: "Birth of Lord Hanuman, the symbol of strength and devotion.",
    whyCelebrated: "Hanuman Jayanti celebrates the birth of Lord Hanuman, the devoted follower of Lord Rama. Known for his immense strength, courage, and unwavering devotion, Hanuman is worshipped for protection from evil and for strength to overcome life's challenges.",
    traditions: [
      "Reciting Hanuman Chalisa and Sundarkand",
      "Applying sindoor (vermillion) to Hanuman idols",
      "Organizing strength competitions and wrestling matches",
      "Distributing prasad of besan laddu and fruits",
      "Reading stories of Hanuman's bravery and devotion"
    ],
    regions: ["All over India", "Nepal", "Trinidad", "Mauritius"],
    significance: "The festival celebrates devotion, strength, courage, and selfless service.",
    duration: "1 day",
    popularFoods: ["Besan laddu", "Churma", "Fruits", "Milk", "Honey"],
    colors: ["Red", "Orange", "Yellow", "Saffron"]
  },
  {
    name: "Baisakhi",
    date: "April 13/14",
    image: "https://kj1bcdn.b-cdn.net/media/89209/baishakhi.jpg",
    description: "Harvest festival and Sikh New Year celebrated in Punjab.",
    whyCelebrated: "Baisakhi celebrates the spring harvest and marks the Sikh New Year. It commemorates the formation of the Khalsa Panth by Guru Gobind Singh in 1699. For farmers, it's a thanksgiving festival for the abundant harvest of winter crops.",
    traditions: [
      "Visiting Gurudwaras and offering prayers",
      "Performing traditional Bhangra and Gidda dances",
      "Organizing colorful processions (Nagar Kirtan)",
      "Sharing community meals (Langar) at Gurudwaras",
      "Flying kites and participating in folk games"
    ],
    regions: ["Punjab", "Haryana", "Himachal Pradesh", "Delhi", "Sikh communities worldwide"],
    significance: "The festival celebrates harvest abundance, community spirit, and Sikh heritage.",
    duration: "1 day",
    popularFoods: ["Sarson da saag", "Makki di roti", "Punjabi sweets", "Lassi", "Chole bhature"],
    colors: ["Yellow", "Orange", "Blue", "White"]
  },
  // MAY FESTIVALS
  {
    name: "Akshaya Tritiya",
    date: "May",
    image: "https://th.bing.com/th/id/R.e99d36414d5203c65ea08d2487c14f92?rik=GB1blORrDeycgA&riu=http%3a%2f%2findianastrologyguru.in%2fwp-content%2fuploads%2f2023%2f06%2fakshaya-tritiya.webp&ehk=mlg3AL%2bQoSYMoBtYW60%2f2zeAoD2sGqmScg6WsPJdcag%3d&risl=&pid=ImgRaw&r=0",
    description: "Auspicious day for new beginnings and buying gold.",
    whyCelebrated: "Akshaya Tritiya is considered one of the most auspicious days in the Hindu calendar. 'Akshaya' means never diminishing, and it's believed that any good deed performed on this day brings eternal benefits. It's also associated with Lord Vishnu and Goddess Lakshmi.",
    traditions: [
      "Buying gold, silver, and precious items",
      "Starting new ventures and businesses",
      "Performing charity and donating to the needy",
      "Worshipping Lord Vishnu and Goddess Lakshmi",
      "Making investments and financial planning"
    ],
    regions: ["All over India", "Nepal", "Particularly popular among business communities"],
    significance: "The festival celebrates prosperity, wealth, and auspicious new beginnings.",
    duration: "1 day",
    popularFoods: ["Sweets", "Kheer", "Halwa", "Coconut water", "Traditional feast"],
    colors: ["Gold", "Yellow", "Red", "Green"]
  },
  {
    name: "Buddha Purnima",
    date: "May",
    image: "https://cdn.99pandit.com/images/blogsimg/Buddha-Purnima-1.webp",
    description: "Celebration of the birth, enlightenment and death of Lord Buddha.",
    whyCelebrated: "Buddha Purnima celebrates three significant events in Lord Buddha's life - his birth, enlightenment, and death (Parinirvana). The festival honors Buddha's teachings of peace, compassion, non-violence, and the path to liberation from suffering.",
    traditions: [
      "Visiting Buddhist temples and monasteries",
      "Meditation and chanting Buddhist prayers",
      "Decorating Buddha statues with flowers and lights",
      "Offering kheer and sweets at Buddha statues",
      "Practicing acts of kindness and charity"
    ],
    regions: ["All over India", "Nepal", "Sri Lanka", "Buddhist communities worldwide"],
    significance: "The festival celebrates peace, compassion, wisdom, and the path to enlightenment.",
    duration: "1 day",
    popularFoods: ["Kheer", "Fruits", "Vegetarian meals", "Sweet rice", "Simple monastery food"],
    colors: ["White", "Yellow", "Orange", "Blue"]
  },
  {
    name: "Jagannath Rath Yatra",
    date: "May/June",
    image: "https://www.financialexpress.com/wp-content/uploads/2021/07/rath-yatra.jpg",
    description: "Chariot festival of Lord Jagannath in Puri.",
    whyCelebrated: "Jagannath Rath Yatra celebrates Lord Jagannath's journey to visit his aunt's temple. The massive chariots carrying Lord Jagannath, his brother Balabhadra, and sister Subhadra represent the divine journey and provide darshan to devotees who cannot enter the main temple.",
    traditions: [
      "Pulling the massive wooden chariots with ropes",
      "Singing devotional songs during the procession",
      "Offering prayers and flowers to the deities",
      "Preparing mahaprasad (sacred food) for distribution",
      "Participating in the grand procession"
    ],
    regions: ["Puri, Odisha", "Other parts of India", "ISKCON temples worldwide"],
    significance: "The festival celebrates divine accessibility and the universal nature of God's love.",
    duration: "9 days",
    popularFoods: ["Mahaprasad", "Kheer", "Rasgulla", "Anna prasad", "Sweet rice"],
    colors: ["Yellow", "Red", "Green", "White"]
  },
  // JUNE FESTIVALS
  {
    name: "Ganga Dussehra",
    date: "June",
    image: "https://th.bing.com/th/id/R.860eeb80d6ae55f07556d9fb1b05b9d0?rik=BsSxA8sYroo2fA&riu=http%3a%2f%2fimg.indiaonline.in%2fganga%2fGanga-Dussehra-34.jpg&ehk=cA5mEhnfXelaZwMpwZ1BBzT9Wi2FUmtCbXnR6m9CL0s%3d&risl=&pid=ImgRaw&r=0",
    description: "Celebrates the descent of the Ganges to Earth.",
    whyCelebrated: "Ganga Dussehra celebrates the descent of River Ganga from heaven to earth, brought down by King Bhagirath's penance to purify the souls of his ancestors. The festival honors the sacred river's power to cleanse sins and grant moksha (liberation).",
    traditions: [
      "Taking holy dips in the Ganges river",
      "Performing Ganga Aarti on the riverbanks",
      "Floating diyas and flowers in the river",
      "Offering prayers and making wishes",
      "Donating to charity and feeding the poor"
    ],
    regions: ["All over India", "Particularly along Ganges belt", "Uttar Pradesh", "Bihar", "West Bengal"],
    significance: "The festival celebrates the sacred river's purifying power and spiritual cleansing.",
    duration: "10 days",
    popularFoods: ["Prasad", "Kheer", "Fruits", "Simple vegetarian food", "Holy water"],
    colors: ["White", "Yellow", "Orange", "Blue"]
  },
  {
    name: "Yogi Jayanti",
    date: "June 21",
    image: "https://www.baps.org/Data/Sites/1/Media/OtherImages/23554/webimages/Yogi_Jayanti_thumbnail.jpeg",
    description: "Birth anniversary of Swami Sivananda and celebration of yoga.",
    whyCelebrated: "Yogi Jayanti celebrates the birth anniversary of great yoga masters and coincides with International Yoga Day. It honors the ancient practice of yoga and its contribution to physical, mental, and spiritual well-being.",
    traditions: [
      "Practicing yoga asanas and meditation",
      "Organizing yoga workshops and sessions",
      "Reading spiritual texts and scriptures",
      "Honoring yoga gurus and teachers",
      "Promoting health and wellness awareness"
    ],
    regions: ["All over India", "Yoga centers worldwide", "Particularly popular in spiritual communities"],
    significance: "The festival celebrates the ancient wisdom of yoga and its global impact on wellness.",
    duration: "1 day",
    popularFoods: ["Sattvic food", "Fruits", "Nuts", "Herbal tea", "Light vegetarian meals"],
    colors: ["White", "Orange", "Yellow", "Green"]
  },
  // JULY FESTIVALS
  {
    name: "Guru Purnima",
    date: "July",
    image: "https://as1.ftcdn.net/v2/jpg/07/97/78/54/1000_F_797785421_HW4IVycPoTtuP3RsibO9Q8yF2ztyflcJ.jpg",
    description: "Festival to honor spiritual and academic teachers.",
    whyCelebrated: "Guru Purnima honors the spiritual and academic gurus who guide us on the path of knowledge and enlightenment. It celebrates the guru-disciple tradition and expresses gratitude to teachers who shape our lives and impart wisdom.",
    traditions: [
      "Offering prayers and flowers to gurus",
      "Seeking blessings from teachers and mentors",
      "Organizing cultural programs honoring educators",
      "Reading spiritual texts and teachings",
      "Performing pada puja (washing guru's feet)"
    ],
    regions: ["All over India", "Nepal", "Buddhist and Hindu communities worldwide"],
    significance: "The festival celebrates the importance of knowledge, learning, and teacher-student relationships.",
    duration: "1 day",
    popularFoods: ["Sweets", "Fruits", "Kheer", "Prasad", "Simple vegetarian meals"],
    colors: ["Yellow", "Orange", "White", "Red"]
  },
  {
    name: "Nag Panchami",
    date: "July/August",
    image: "https://goodmorningimageshd.com/wp-content/uploads/Happy-Naag-Panchami-Animated-Wallpaper.jpg",
    description: "Worship of serpent gods.",
    whyCelebrated: "Nag Panchami is dedicated to the worship of snakes, considered sacred in Hindu mythology. It seeks protection from snake bites and honors the serpent gods like Shesha, Vasuki, and others mentioned in ancient scriptures.",
    traditions: [
      "Worshipping snake idols and live snakes",
      "Offering milk, honey, and flowers to snake images",
      "Drawing snake figures with turmeric and vermillion",
      "Visiting snake temples and performing rituals",
      "Avoiding digging earth to prevent harming snakes"
    ],
    regions: ["All over India", "Nepal", "Particularly popular in rural areas"],
    significance: "The festival celebrates the ecological balance and reverence for nature's creatures.",
    duration: "1 day",
    popularFoods: ["Milk", "Sweets", "Fruits", "Rice", "Traditional vegetarian food"],
    colors: ["White", "Yellow", "Red", "Green"]
  },
  {
    name: "Bonalu",
    date: "July/August",
    image: "https://files.prokerala.com/news/photos/imgs/1200/people-participate-in-bonalu-celebrations-in-724073.jpg",
    description: "Festival honoring Goddess Mahakali in Telangana.",
    whyCelebrated: "Bonalu is dedicated to Goddess Mahakali and is celebrated to seek her blessings for protection, health, and prosperity. The festival is a thanksgiving to the goddess for fulfilling devotees' wishes and protecting them from evil forces.",
    traditions: [
      "Offering cooked rice in earthen pots to the goddess",
      "Women carrying decorated pots on their heads",
      "Performing traditional folk dances and songs",
      "Oracle predictions (Potharaju performances)",
      "Colorful processions to temples"
    ],
    regions: ["Telangana", "Andhra Pradesh", "Hyderabad", "Secunderabad"],
    significance: "The festival celebrates feminine divine power and community unity.",
    duration: "1 month (different areas celebrate on different days)",
    popularFoods: ["Bonam (rice offering)", "Jaggery", "Coconut", "Traditional sweets", "Prasadam"],
    colors: ["Red", "Yellow", "Green", "White"]
  },
  // AUGUST FESTIVALS
  {
    name: "Raksha Bandhan",
    date: "August",
    image: "https://images.herzindagi.info/image/2023/Aug/raksha-bandhan-in-tamil.jpg",
    description: "Celebration of brother-sister bond with rakhi tying.",
    whyCelebrated: "Raksha Bandhan celebrates the sacred bond between brothers and sisters. The festival signifies the brother's promise to protect his sister and the sister's prayers for her brother's well-being. It strengthens family bonds and celebrates unconditional love.",
    traditions: [
      "Sisters tying colorful rakhis on brothers' wrists",
      "Brothers giving gifts and money to sisters",
      "Performing aarti and applying tilaka",
      "Sharing sweets and family feasts",
      "Exchanging promises of love and protection"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Indian diaspora worldwide"],
    significance: "The festival celebrates sibling love, protection, and family bonds.",
    duration: "1 day",
    popularFoods: ["Sweets", "Kheer", "Halwa", "Dry fruits", "Traditional delicacies"],
    colors: ["Red", "Yellow", "Golden", "Pink", "Green"]
  },
  {
    name: "Janmashtami",
    date: "August",
    image: "https://tse4.mm.bing.net/th/id/OIP.DQ5cNnli-CgMIQl7eMnrxQHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Celebration of Lord Krishna's birth.",
    whyCelebrated: "Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Lord Vishnu. Born to destroy evil and restore righteousness, Krishna is worshipped as the divine child, the supreme lover, and the teacher of the Bhagavad Gita.",
    traditions: [
      "Fasting until midnight (Krishna's birth time)",
      "Decorating Krishna temples and homes",
      "Performing Dahi Handi (pot-breaking) competitions",
      "Singing bhajans and Krishna kirtans",
      "Creating baby Krishna cradles and swings"
    ],
    regions: ["All over India", "Nepal", "ISKCON centers worldwide"],
    significance: "The festival celebrates divine love, protection of dharma, and childhood innocence.",
    duration: "1-2 days",
    popularFoods: ["Makhan (butter)", "Mishri", "Panjiri", "Kheer", "56 bhog varieties"],
    colors: ["Yellow", "Blue", "White", "Green"]
  },
  {
    name: "Onam",
    date: "August/September",
    image: "https://images.astroyogi.com/astroyogi2017/english/images/astrology/banner/festival-onam.webp",
    description: "Kerala's harvest festival honoring King Mahabali.",
    whyCelebrated: "Onam celebrates the homecoming of the beloved demon king Mahabali, who ruled Kerala with justice and prosperity. The festival honors his annual visit to his subjects and celebrates the golden era of Kerala under his rule.",
    traditions: [
      "Creating intricate Pookalam (flower carpets)",
      "Preparing elaborate Onam Sadhya (feast)",
      "Performing traditional Kathakali and Mohiniyattam dances",
      "Organizing Vallam Kali (boat races)",
      "Wearing traditional Kerala attire"
    ],
    regions: ["Kerala", "Tamil Nadu", "Karnataka", "Malayali communities worldwide"],
    significance: "The festival celebrates equality, prosperity, and cultural heritage of Kerala.",
    duration: "10 days",
    popularFoods: ["Onam Sadhya", "Payasam", "Avial", "Sambar", "Traditional Kerala dishes"],
    colors: ["Golden yellow", "White", "Green", "Red"]
  },
  {
    name: "Ganesh Chaturthi",
    date: "August/September",
    image: "https://www.visittnt.com/blog/wp-content/uploads/2019/08/Ganesh-festival.jpg",
    description: "Festival celebrating Lord Ganesha's birthday with grand processions and prayers.",
    whyCelebrated: "Ganesh Chaturthi celebrates the birth of Lord Ganesha, the remover of obstacles and the patron of arts and sciences. People bring home Ganesha idols and worship him for wisdom, prosperity, and good fortune before immersing the idols in water.",
    traditions: [
      "Installing colorful Ganesha idols in homes and pandals",
      "Offering modaks (sweet dumplings) to Lord Ganesha",
      "Singing devotional songs and prayers",
      "Grand processions during visarjan (immersion)",
      "Community gatherings and cultural programs"
    ],
    regions: ["Maharashtra", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Goa"],
    significance: "The festival brings communities together and celebrates new beginnings.",
    duration: "1-11 days",
    popularFoods: ["Modak", "Laddu", "Puran Poli", "Coconut rice"],
    colors: ["Red", "Yellow", "Orange", "Green"]
  },
  // SEPTEMBER FESTIVALS
  {
    name: "Pitru Paksha",
    date: "September",
    image: "https://images.astroyogi.com/astroyogi2017/english/images/astrology/banner/festival-pitra-paksha.webp",
    description: "Period to honor ancestors with offerings.",
    whyCelebrated: "Pitru Paksha is a 16-day period dedicated to honoring deceased ancestors (pitrus). Hindus believe that performing shraddha rituals during this time helps the souls of ancestors attain peace and salvation, while bringing blessings to the living family members.",
    traditions: [
      "Performing Shraddha rituals with food offerings to ancestors",
      "Offering prayers with sesame seeds, barley, and water",
      "Feeding Brahmins and the poor as a form of charity",
      "Visiting holy places like Gaya for ancestral rituals",
      "Avoiding new ventures and auspicious activities"
    ],
    regions: ["All Hindu communities", "Especially North India", "Bihar", "Uttar Pradesh", "Bengal"],
    significance: "This sacred period strengthens the spiritual connection between the living and the deceased, ensuring ancestral blessings and family prosperity.",
    duration: "16 days",
    popularFoods: ["Kheer", "Puri", "Rice", "Dal", "Sesame seeds"],
    colors: ["White", "Yellow", "Saffron", "Black", "Natural colors"]
  },
  {
    name: "Navratri",
    date: "September/October",
    image: "https://tse4.mm.bing.net/th/id/OIP.8XDf2EmxRN8ZuJQMupz6MAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Nine-night festival worshipping Goddess Durga in her nine different forms.",
    whyCelebrated: "Navratri honors the nine forms of Goddess Durga over nine nights, celebrating the divine feminine energy (Shakti). Each day is dedicated to a different avatar of the goddess, seeking her blessings for protection, prosperity, and spiritual growth.",
    traditions: [
      "Daily prayers to different forms of Goddess Durga",
      "Traditional Garba and Dandiya Raas dances",
      "Fasting and eating only specific foods",
      "Wearing different colors each day",
      "Setting up Golu (doll displays) in South India"
    ],
    regions: ["Gujarat", "Rajasthan", "Maharashtra", "West Bengal", "Karnataka"],
    significance: "The festival celebrates divine feminine power and spiritual purification.",
    duration: "9 nights",
    popularFoods: ["Sabudana khichdi", "Fruit", "Milk", "Nuts", "Vrat recipes"],
    colors: ["Different color each day", "Red", "Yellow", "Green", "Orange"]
  },
  {
    name: "Durga Puja",
    date: "September/October",
    image: "https://img-cdn.publive.online/fit-in/1200x675/odishatv/media/media_files/2025/09/29/durga-puja-2025-bundelkhands-shivani-dham-inspires-jaw-dropping-replica-in-kolkata-2025-09-29-15-54-47.jpg",
    description: "Celebration honoring Goddess Durga's victory over the buffalo demon Mahishasura.",
    whyCelebrated: "Durga Puja celebrates the victory of Goddess Durga over the buffalo demon Mahishasura, symbolizing the triumph of good over evil. It also marks the homecoming of Goddess Durga to her parental home, representing the return of a daughter.",
    traditions: [
      "Installing artistic Durga idols in decorative pandals",
      "Daily prayers and cultural programs",
      "Traditional dhunuchi dance with incense",
      "Pushpanjali (flower offerings) ceremony",
      "Grand immersion procession on Dashami"
    ],
    regions: ["West Bengal", "Assam", "Odisha", "Tripura", "Bangladesh"],
    significance: "The festival celebrates feminine power and the victory of righteousness.",
    duration: "10 days",
    popularFoods: ["Bhog", "Fish curry", "Khichuri", "Payesh", "Sweets"],
    colors: ["Red", "White", "Gold", "Yellow"]
  },
  // OCTOBER FESTIVALS
  {
    name: "Dussehra",
    date: "October",
    image: "https://tse1.mm.bing.net/th/id/OIP.daIC5i9QNEoNeiSMB1tHcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Festival celebrating Lord Rama's victory over Ravana.",
    whyCelebrated: "Dussehra celebrates the victory of Lord Rama over the ten-headed demon king Ravana, symbolizing the triumph of good over evil. It also commemorates Goddess Durga's victory over the buffalo demon Mahishasura, representing the victory of righteousness.",
    traditions: [
      "Burning giant effigies of Ravana, Meghnath, and Kumbhakarna",
      "Organizing Ramlila performances depicting Ramayana",
      "Worshipping weapons and tools (Ayudha Puja)",
      "Exchanging Apta leaves as symbols of gold",
      "Performing cultural programs and processions"
    ],
    regions: ["All over India", "Nepal", "Particularly grand in North India"],
    significance: "The festival celebrates the victory of truth over falsehood and righteousness over evil.",
    duration: "1 day (culmination of 9-day Navratri)",
    popularFoods: ["Sweets", "Jalebi", "Samosa", "Traditional feast", "Seasonal fruits"],
    colors: ["Red", "Yellow", "Orange", "Green"]
  },
  {
    name: "Karva Chauth",
    date: "October",
    image: "https://images.squarespace-cdn.com/content/v1/5b4e8a4b12b13f70b2122801/1571282741344-C4WPSMYH75XV6PKIDSQJ/KARVACHAUTH2.jpg",
    description: "Fasting ritual by married women for husband's long life.",
    whyCelebrated: "Karva Chauth is observed by married Hindu women who fast from sunrise to moonrise for the safety, well-being, and longevity of their husbands. The festival strengthens the bond between husband and wife and is rooted in devotion and sacrifice.",
    traditions: [
      "Dawn to moonrise fasting without food or water",
      "Applying henna (mehndi) on hands with intricate designs",
      "Dressing in red/pink saris with traditional jewelry",
      "Breaking fast only after seeing moon through a sieve",
      "Exchanging gifts and sweets with other married women"
    ],
    regions: ["North India", "Rajasthan", "Punjab", "Haryana", "Uttar Pradesh"],
    significance: "This festival celebrates marital love, devotion, and the strength of married women in Indian culture.",
    duration: "1 day",
    popularFoods: ["Sweets after breaking fast", "Fruits", "Traditional dinner", "Sargi (pre-dawn meal)", "Mathri"],
    colors: ["Red", "Pink", "Maroon", "Orange", "Golden"]
  },
  {
    name: "Diwali",
    date: "October/November",
    image: "https://static.tnn.in/photo/msid-94777187,updatedat-1665465849976,width-1280,height-720,resizemode-75/94777187.jpg",
    description: "Festival of lights, symbolizing victory of light over darkness.",
    category: "Religious",
    whyCelebrated: "Diwali commemorates Lord Rama's return to Ayodhya after 14 years of exile and his victory over the demon king Ravana. It celebrates the victory of light over darkness, good over evil, and knowledge over ignorance. People welcome Goddess Lakshmi for prosperity.",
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
    whyCelebrated: "Govardhan Puja commemorates Lord Krishna's divine act of lifting the Govardhan hill to protect the villagers of Vrindavan from torrential rains sent by Indra. It celebrates Krishna's protection of his devotees and the importance of nature worship.",
    traditions: [
      "Creating small hillocks of cow dung or clay representing Govardhan hill",
      "Decorating the hillocks with flowers, diyas, and food offerings",
      "Performing parikrama (circumambulation) around the Govardhan hillock",
      "Offering 56 different food items (Chhappan Bhog) to Lord Krishna",
      "Feeding cows and serving community meals"
    ],
    regions: ["Uttar Pradesh", "Mathura-Vrindavan", "Rajasthan", "Gujarat", "Haryana"],
    significance: "This festival emphasizes environmental protection, divine grace, and the power of devotion over ego.",
    duration: "1 day",
    popularFoods: ["Chhappan Bhog", "Makhan Mishri", "Laddu", "Kheer", "Seasonal vegetables"],
    colors: ["Yellow", "Green", "Orange", "Red", "Blue"]
  },
  {
    name: "Bhai Dooj",
    date: "November",
    image: "https://img.freepik.com/premium-vector/happy-bhai-dooj-indian-festival-celebration-sister-pray-brother-protection-greeting-card-design_981400-212.jpg?w=2000",
    description: "Festival celebrating sibling love, similar to Raksha Bandhan.",
    whyCelebrated: "Bhai Dooj celebrates the sacred bond between brothers and sisters. Legend says that when Yamraj (God of Death) visited his sister Yamuna, she applied tilaka on his forehead and fed him. Pleased by her love, Yamraj blessed that any brother who receives tilaka from his sister on this day will be protected from death.",
    traditions: [
      "Sisters applying tilaka (vermillion mark) on brothers' foreheads",
      "Sisters performing aarti and offering prayers for brothers' well-being",
      "Brothers giving gifts and promising to protect their sisters",
      "Sharing festive meals and sweets together",
      "Visiting family homes and strengthening sibling bonds"
    ],
    regions: ["All India", "Especially North India", "Maharashtra", "Gujarat", "Rajasthan"],
    significance: "This festival reinforces family values, sibling love, and the protective relationship between brothers and sisters.",
    duration: "1 day",
    popularFoods: ["Sweets", "Special family meals", "Kheer", "Halwa", "Traditional delicacies"],
    colors: ["Red", "Yellow", "Orange", "Pink", "Green"]
  },
  // DECEMBER FESTIVALS
  {
    name: "Gita Jayanti",
    date: "December",
    image: "https://images.ganeshaspeaks.com/Content-OtherImages/gita-jayanti-21-750.webp",
    description: "Celebration of the day Bhagavad Gita was revealed to Arjuna.",
    whyCelebrated: "Gita Jayanti commemorates the day when Lord Krishna delivered the sacred Bhagavad Gita to Arjuna on the battlefield of Kurukshetra. This divine discourse contains the essence of Hindu philosophy, dharma, and the path to spiritual liberation.",
    traditions: [
      "Reciting and reading verses from the Bhagavad Gita",
      "Organizing satsangs and spiritual discourses",
      "Performing special pujas and aarti to Lord Krishna",
      "Distributing free copies of the Bhagavad Gita",
      "Conducting seminars on Krishna's teachings and philosophy"
    ],
    regions: ["All India", "Kurukshetra (Haryana)", "ISKCON temples worldwide", "Gujarat", "Maharashtra"],
    significance: "This day celebrates the universal wisdom of the Bhagavad Gita and its relevance in guiding humanity toward righteousness and spiritual growth.",
    duration: "1 day",
    popularFoods: ["Prasadam", "Simple vegetarian meals", "Kheer", "Fruits", "Sacred offerings"],
    colors: ["Yellow", "Saffron", "White", "Blue", "Green"]
  },
  {
    name: "Margashirsha Ekadashi",
    date: "December",
    image: "https://tse2.mm.bing.net/th/id/OIP.loedpvtXkm9nfsxOQU63aQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Ekadashi observed for spiritual growth and penance.",
    whyCelebrated: "Margashirsha Ekadashi, also known as Mokshada Ekadashi, is considered one of the most sacred Ekadashi days. It is believed that observing this fast liberates the soul from the cycle of birth and death, leading to moksha (salvation).",
    traditions: [
      "Observing complete fast from sunrise to sunrise next day",
      "Performing special prayers and meditation",
      "Reading Vishnu Sahasranama and devotional texts",
      "Staying awake all night in prayer and devotion",
      "Giving charity and helping the needy"
    ],
    regions: ["All Hindu communities", "Especially Vaishnava devotees", "North India", "South India", "ISKCON centers"],
    significance: "This Ekadashi is considered the most powerful for spiritual purification and attaining liberation from worldly bondage.",
    duration: "1 day (with night vigil)",
    popularFoods: ["Fruits and milk (for those who can't fast completely)", "Tulsi leaves", "Sacred water", "Simple sattvic food after breaking fast"],
    colors: ["White", "Yellow", "Saffron", "Blue", "Green"]
  },
  {
    name: "Christmas",
    date: "December 25",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*rwXrkO2gTD9nfnGhUQdSQw.jpeg",
    description: "Though primarily Christian, it is widely celebrated across India.",
    whyCelebrated: "Christmas celebrates the birth of Jesus Christ, the central figure of Christianity. In India, it is celebrated not just by Christians but by people of all faiths as a festival of love, peace, and goodwill. It represents the message of love, compassion, and unity.",
    traditions: [
      "Attending midnight mass and special church services",
      "Decorating Christmas trees with lights and ornaments",
      "Exchanging gifts and Christmas cards with family and friends",
      "Preparing special Christmas cakes and festive meals",
      "Singing Christmas carols and spreading joy in communities"
    ],
    regions: ["All India", "Especially Kerala", "Goa", "Northeast India", "Major cities with Christian communities"],
    significance: "Christmas promotes universal values of love, peace, and brotherhood, transcending religious boundaries in India's diverse society.",
    duration: "1 day (with Christmas Eve celebrations)",
    popularFoods: ["Christmas cake", "Plum cake", "Wine", "Roast chicken", "Special Christmas dinner"],
    colors: ["Red", "Green", "Gold", "White", "Silver"]
  }
];

const Festivals = () => {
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
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(
        `Check out ${festival.name} festival! ${festival.description} - ${window.location.href}`
      );
      // You could add a toast notification here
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm text-white border border-purple-500/30 px-6 py-3 rounded-full mb-6 shadow-lg">
              <Calendar className="w-5 h-5 text-purple-400" />
              <span className="font-semibold">Festival Calendar</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Celebrate India's Vibrant Festivals
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Experience the colors, traditions, and joy of India's diverse cultural celebrations throughout the year.
            </p>
          </div>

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
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredFestivals.map((festival, index) => (
              <Card
                key={index}
                className="group overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm border border-slate-600/50 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-3 hover:scale-105 cursor-pointer"
                onClick={() => setSelectedFestival(festival)}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-purple-900/20" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
                      {festival.date}
                    </p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 backdrop-blur-sm rounded-full p-2 border border-white/20">
                      <Info className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  {festival.category && (
                    <div className="absolute top-4 left-4">
                      <Badge className={`text-xs px-2 py-1 ${getCategoryBadgeStyle(festival.category)}`}>
                        {festival.category}
                      </Badge>
                    </div>
                  )}
                  {favorites.includes(festival.name) && (
                    <div className="absolute top-16 left-4">
                      <div className="bg-red-500/20 backdrop-blur-sm rounded-full p-1.5 border border-red-500/30">
                        <BookmarkPlus className="w-3 h-3 text-red-400" />
                      </div>
                    </div>
                  )}
                </div>
                <CardContent className="p-6 bg-gradient-to-br from-slate-800/70 to-slate-700/50">
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-300 transition-colors">
                    {festival.name}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                    {festival.description}
                  </p>
                  <div className="mt-4 flex items-center text-purple-400 text-sm font-medium group-hover:text-pink-400 transition-colors">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Click to explore traditions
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