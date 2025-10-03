import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogConte  // April
  {
    name: "Rama Navami",
    date: "April",
    image: "https://www.seema.com/w  {
    name: "Janmashtami",
     {
    name: "Ganesh Chaturthi",
    date: "September",
    image: "https://www.visittnt.com/blog/wp-content/uploads/2019/08/Ganesh-festival.jpg",
    description: "Festival celebrating Lord Ganesha's birthday.",
    whyCelebrated: "Ganesh Chaturthi celebrates the birth of Lord Ganesha, the elephant-headed deity known as the remover of obstacles and the lord of beginnings. The festival honors Ganesha as the patron of arts, sciences, and new ventures. It's believed that Ganesha visits Earth during this time to bless his devotees.",
    traditions: [
      "Installing elaborate Ganesha idols in homes and public places",
      "Daily prayers and offerings for 11 days",
      "Preparing modaks (Ganesha's favorite sweet)",
      "Community celebrations with cultural programs",
      "Grand processions during visarjan (immersion)",
      "Eco-friendly celebrations with clay idols",
      "Chanting 'Ganpati Bappa Morya'",
      "Decorating pandals with lights and flowers"
    ],
    regions: ["Maharashtra (major)", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Goa"],
    significance: "The festival represents new beginnings, wisdom, and the removal of obstacles. It promotes community unity and environmental consciousness through eco-friendly celebrations.",
    duration: "1, 3, 5, 7, or 11 days (varies by celebration)",
    popularFoods: ["Modak", "Laddu", "Puran Poli", "Karanji", "Ukadiche Modak"],
    colors: ["Red", "Yellow", "Orange", "Green"]
  }, "August",
    image: "https://tse4.mm.bing.net/th/id/OIP.DQ5cNnli-CgMIQl7eMnrxQHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Celebration of Lord Krishna's birth.",
    whyCelebrated: "Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Lord Vishnu. According to Hindu mythology, Krishna was born at midnight to destroy evil forces and establish dharma on Earth. The festival commemorates his divine leelas (plays) and teachings, especially the Bhagavad Gita.",
    traditions: [
      "Midnight celebration marking Krishna's birth time",
      "Dahi Handi - forming human pyramids to break pots",
      "Decorating homes and temples with flowers",
      "Singing Krishna bhajans and devotional songs",
      "Preparing Krishna's favorite foods",
      "Rocking cradles with baby Krishna idols",
      "Fasting until midnight followed by feasting",
      "Enacting scenes from Krishna's childhood"
    ],
    regions: ["All over India", "Mathura-Vrindavan (major celebrations)", "Maharashtra", "Gujarat"],
    significance: "The festival represents divine love, devotion, and the playful aspect of divinity. Krishna symbolizes love, joy, and the destruction of ego and evil.",
    duration: "2 days (including Nandotsav the next day)",
    popularFoods: ["Makhan (butter)", "Mishri", "Panjiri", "Kheer", "Laddu", "Pedha"],
    colors: ["Blue", "Yellow", "White", "Peacock colors"]
  },ent/uploads/2022/05/Ram-Navami2.jpg",
    description: "Celebration of Lord Rama's birth.",
    whyCelebrated: "Rama Navami celebrates the birth of Lord Rama, the seventh avatar of Lord Vishnu and the hero of the epic Ramayana. It marks the victory of good over evil and the importance of righteousness (dharma). Devotees believe that Rama was born to rid the world of evil and establish dharma.",
    traditions: [
      "Reading and reciting the Ramayana",
      "Decorating temples with flowers and lights",
      "Organizing processions with Rama's idols",
      "Singing bhajans and kirtans",
      "Offering prayers at temples",
      "Distributing prasad and charitable donations",
      "Performing Ram Navami puja at home"
    ],
    regions: ["All over India", "Nepal", "Sri Lanka", "Mauritius"],
    significance: "The festival represents the triumph of righteousness over evil, devotion to duty, and the ideal of perfect governance. Rama is considered the ideal man (Maryada Purushottam).",
    duration: "1 day (9 days of Chaitra Navratri culminating in Rama Navami)",
    popularFoods: ["Panakam (jaggery drink)", "Kosambari", "Payasam", "Sundal", "Fruits"],
    colors: ["Yellow", "Red", "Orange", "White"]
  },logHeader, DialogTitle } from "@/components/ui/dialog";
import { Ba  {
    name: "Durga Puja",
    date: "October",
    image: "https://img-cdn.publive.online/fit-in/1200x675/odishatv/media/media_files/2025/09/29/durga-puja-2025-bundelkhands-shivani-dham-inspires-jaw-dropping-replica-in-kolkata-2025-09-29-15-54-47.jpg",
    description: "Celebration honoring Goddess Durga's victory over evil.",
    whyCelebrated: "Durga Puja celebrates Goddess Durga's victory over the buffalo demon Mahishasura, symbolizing the triumph of good over evil. It honors the divine feminine power (Shakti) and is considered the homecoming of Goddess Durga to her parental home.",
    traditions: [
      "Elaborate pandal (temporary structure) decorations",
      "Beautiful clay idol installations",
      "Cultural programs including dance and music",
      "Community feasting and celebration",
      "Pushpanjali (flower offerings) to the goddess",
      "Sindoor Khela (vermillion play) on the last day",
      "Immersion of idols in water bodies"
    ],
    regions: ["West Bengal", "Assam", "Odisha", "Tripura", "Bihar", "Jharkhand"],
    significance: "Durga Puja represents the power of good over evil and celebrates feminine divinity. It's the biggest festival in Bengal, bringing communities together in grand celebrations.",
    duration: "10 days (Mahalaya to Dashami)",
    popularFoods: ["Khichuri", "Beguni", "Fish Curry", "Luchi", "Payesh", "Sandesh"],
    colors: ["Red", "Yellow", "Gold", "White", "Orange"]
  },from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, MapPin, Clock, Heart, Star, Info, Sparkles } from "lucide-react";
import { useState } from "react";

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
}

const festivals: Festival[] = [
  // January
  {
    name: "Makar Sankranti",
    date: "January 14",
    image: "https://imgeng.jagran.com/images/2023/jan/makarsankrantikites1673591360257.jpg",
    description: "Harvest festival marking the sun's transition into Capricorn.",
    whyCelebrated: "Makar Sankranti celebrates the sun's journey northward (Uttarayan) and marks the end of winter solstice. It signifies new beginnings, the harvest of winter crops, and the triumph of light over darkness. The festival honors Surya (Sun God) and celebrates the abundance of the harvest season.",
    traditions: [
      "Flying colorful kites in the sky",
      "Taking holy baths in rivers, especially Ganga",
      "Preparing and sharing traditional sweets made of sesame and jaggery",
      "Exchanging gifts and sweets with neighbors",
      "Performing charity and donating to the needy"
    ],
    regions: ["Gujarat", "Rajasthan", "Maharashtra", "Karnataka", "Andhra Pradesh", "Punjab"],
    significance: "The festival marks the astronomical event of the sun entering Capricorn. It's considered highly auspicious for spiritual practices, new ventures, and religious ceremonies.",
    duration: "1-4 days (varies by region)",
    popularFoods: ["Til-gul laddu", "Khichdi", "Pongal", "Undhiyu", "Puran poli"],
    colors: ["Yellow", "Orange", "Red"]
  },
  {
    name: "Pongal",
    date: "January 14-17",
    image: "https://auxiliumcollege.ac.in/uploads/gallery/pongal-celebration-2023/4.jpg",
    description: "Four-day Tamil harvest festival with traditional food and celebrations.",
    whyCelebrated: "Pongal is celebrated to thank nature, the sun, and the farm animals that help in agriculture. It marks the end of winter solstice and the beginning of the sun's six-month-long journey northwards. The festival celebrates the harvest of rice and other crops.",
    traditions: [
      "Cooking Pongal (sweet rice dish) in new clay pots",
      "Decorating homes with kolam (rangoli)",
      "Worshipping cattle and decorating them with bells and colors",
      "Flying kites and enjoying traditional games",
      "Visiting temples and offering prayers to Sun God"
    ],
    regions: ["Tamil Nadu", "Puducherry", "Sri Lankan Tamils"],
    significance: "Pongal represents gratitude to nature and celebrates the symbiotic relationship between humans, animals, and the environment.",
    duration: "4 days",
    popularFoods: ["Sweet Pongal", "Ven Pongal", "Sakkarai Pongal", "Vadai", "Payasam"],
    colors: ["Yellow", "Green", "Red"]
  },
  {
    name: "Vasant Panchami",
    date: "January/February",
    image: "https://www.jagranimages.com/images/2020/jan/basant1580272618401.jpg",
    description: "Goddess Saraswati worship marking arrival of spring and knowledge.",
    whyCelebrated: "Vasant Panchami honors Goddess Saraswati, the deity of knowledge, music, arts, and wisdom. It marks the onset of spring season and is considered auspicious for starting education, learning new skills, and artistic endeavors.",
    traditions: [
      "Wearing yellow clothes and offering yellow flowers",
      "Placing books and musical instruments before Goddess Saraswati",
      "Children learning to write their first letters",
      "Flying kites to welcome spring",
      "Preparing yellow-colored sweets and foods"
    ],
    regions: ["North India", "West Bengal", "Bihar", "Punjab", "Haryana"],
    significance: "The festival symbolizes renewal, wisdom, and the victory of knowledge over ignorance. Yellow color represents prosperity and spirituality.",
    duration: "1 day",
    popularFoods: ["Kesar Halwa", "Yellow rice", "Meethe Chawal", "Basanti Pulao"],
    colors: ["Yellow", "Mustard", "Golden"]
  },
  // February
  {
    name: "Mahashivratri",
    date: "February/March",
    image: "https://images.unsplash.com/photo-1543828344-8a5b8f0462a8?w=800&q=80",
    description: "Night dedicated to Lord Shiva with fasting and prayers.",
    whyCelebrated: "Mahashivratri commemorates the marriage of Lord Shiva and Goddess Parvati. It's believed that on this night, Lord Shiva performed the cosmic dance of creation, preservation, and destruction. Devotees believe that worshipping Shiva on this night absolves them of sins and grants moksha.",
    traditions: [
      "Observing day-long fast and night-long vigil",
      "Offering bel leaves, milk, and honey to Shiva Lingam",
      "Chanting 'Om Namah Shivaya' throughout the night",
      "Visiting Shiva temples and offering prayers",
      "Performing Rudra Abhishek ceremonies"
    ],
    regions: ["All over India", "Nepal", "Mauritius"],
    significance: "The festival represents the triumph of light over darkness and good over evil. It's considered one of the most auspicious nights for spiritual practices.",
    duration: "1 night and day",
    popularFoods: ["Fasting foods", "Fruits", "Milk", "Thandai", "Bhang lassi"],
    colors: ["White", "Blue", "Orange"]
  },
  {
    name: "Maha Shivaratri",
    date: "February/March",
    image: "https://awakenedlife.love/wp-content/uploads/2024/02/image7-1080x675.png",
    description: "Another celebration dedicated to Lord Shiva, observed by devotees worldwide.",
  },
  {
    name: "Shivaji Jayanti",
    date: "February 19",
    image: "https://menafn.com/updates/pr/2024-02/18/LM_086b1image_story.jpg",
    description: "Birth anniversary of Chhatrapati Shivaji Maharaj, celebrated in Maharashtra.",
    whyCelebrated: "Shivaji Jayanti commemorates the birth of Chhatrapati Shivaji Maharaj, the founder of the Maratha Empire. He is revered as a hero who fought against Mughal rule and established a Hindu kingdom. The day celebrates his contributions to Indian culture, Hindu religion, and regional independence.",
    traditions: [
      "Grand processions and parades",
      "Cultural programs showcasing Marathi heritage",
      "Reading of Shivaji's biography and teachings",
      "Decorating his statues with flowers and garlands",
      "Organizing competitions on Maratha history",
      "Traditional Maharashtrian folk dances and music"
    ],
    regions: ["Maharashtra", "Karnataka", "Goa", "Tamil Nadu"],
    significance: "The festival represents courage, valor, and fight for independence. Shivaji is considered a symbol of Hindu pride and regional identity.",
    duration: "1 day",
    popularFoods: ["Puran Poli", "Modak", "Shrikhand", "Traditional Maharashtrian thali"],
    colors: ["Saffron", "Green", "Maroon"]
  },
  // March
  {
    name: "Holi",
    date: "March",
    image: "https://cdn.pixabay.com/photo/2024/03/16/08/06/happy-holi-hai-8636532_1280.jpg",
    description: "Festival of colors celebrating spring, love, and the victory of good over evil.",
    whyCelebrated: "Holi celebrates the victory of good over evil, commemorating the triumph of devotee Prahlad over the demoness Holika. It also celebrates the divine love between Radha and Krishna. The festival marks the arrival of spring and the end of winter.",
    traditions: [
      "Playing with colored powders and water",
      "Lighting bonfires on Holika Dahan",
      "Singing and dancing to traditional folk songs",
      "Sharing sweets and festive foods with neighbors",
      "Forgiving past grievances and renewing relationships"
    ],
    regions: ["All over India", "Nepal", "Mauritius", "Trinidad"],
    significance: "Holi represents love, forgiveness, and the triumph of good over evil. It breaks social barriers and brings people together regardless of caste, class, or creed.",
    duration: "2 days",
    popularFoods: ["Gujiya", "Mathri", "Dahi Bhalla", "Thandai", "Puran Poli"],
    colors: ["All colors", "Especially Red", "Yellow", "Pink", "Green"]
  },
  {
    name: "Chaitra Navratri",
    date: "March/April",
    image: "https://images.moneycontrol.com/static-mcnews/2025/03/20250306052113_Chaitra-Navratri.png",
    description: "Nine-day festival worshipping Goddess Durga marking the New Year.",
  },
  {
    name: "Gudi Padwa",
    date: "March/April",
    image: "https://media.assettype.com/outlookindia/2024-04/e01dd8ed-09ab-4a1e-a8ab-31d99c9f4040/gudi_padwa.jpg?w=1200&amp;ar=40:21&amp;auto=format%2Ccompress&amp;ogImage=true&amp;mode=crop&amp;enlarge=true&amp;overlay=false&amp;overlay_position=bottom&amp;overlay_width=100",
    description: "New Year festival of Maharashtra celebrated with gudis and feasts.",
  },
  // April
  {
    name: "Rama Navami",
    date: "April",
    image: "https://www.seema.com/wp-content/uploads/2022/05/Ram-Navami2.jpg",
    description: "Celebration of Lord Rama’s birth.",
  },
  {
    name: "Hanuman Jayanti",
    date: "April",
    image: "https://hanumanmandiradelaide.com.au/wp-content/uploads/2024/04/h01-1.jpg",
    description: "Birth of Lord Hanuman, the symbol of strength and devotion.",
  },
  {
    name: "Baisakhi",
    date: "April 13/14",
    image: "https://kj1bcdn.b-cdn.net/media/89209/baishakhi.jpg",
    description: "Harvest festival and Sikh New Year celebrated in Punjab.",
  },
  // May
  {
    name: "Akshaya Tritiya",
    date: "May",
    image: "https://th.bing.com/th/id/R.e99d36414d5203c65ea08d2487c14f92?rik=GB1blORrDeycgA&riu=http%3a%2f%2findianastrologyguru.in%2fwp-content%2fuploads%2f2023%2f06%2fakshaya-tritiya.webp&ehk=mlg3AL%2bQoSYMoBtYW60%2f2zeAoD2sGqmScg6WsPJdcag%3d&risl=&pid=ImgRaw&r=0",
    description: "Auspicious day for new beginnings and buying gold.",
  },
  {
    name: "Buddha Purnima",
    date: "May",
    image: "https://cdn.99pandit.com/images/blogsimg/Buddha-Purnima-1.webp",
    description: "Celebration of the birth, enlightenment and death of Lord Buddha.",
  },
  {
    name: "Jagannath Rath Yatra",
    date: "May/June",
    image: "https://www.financialexpress.com/wp-content/uploads/2021/07/rath-yatra.jpg",
    description: "Chariot festival of Lord Jagannath in Puri.",
  },
  // June
  {
    name: "Ganga Dussehra",
    date: "June",
    image: "https://th.bing.com/th/id/R.860eeb80d6ae55f07556d9fb1b05b9d0?rik=BsSxA8sYroo2fA&riu=http%3a%2f%2fimg.indiaonline.in%2fganga%2fGanga-Dussehra-34.jpg&ehk=cA5mEhnfXelaZwMpwZ1BBzT9Wi2FUmtCbXnR6m9CL0s%3d&risl=&pid=ImgRaw&r=0",
    description: "Celebrates the descent of the Ganges to Earth.",
  },
  {
    name: "Yogi Jayanti",
    date: "June 21",
    image: "https://www.baps.org/Data/Sites/1/Media/OtherImages/23554/webimages/Yogi_Jayanti_thumbnail.jpeg",
    description: "Birth anniversary of Swami Sivananda and celebration of yoga.",
  },
  // July
  {
    name: "Guru Purnima",
    date: "July",
    image: "https://as1.ftcdn.net/v2/jpg/07/97/78/54/1000_F_797785421_HW4IVycPoTtuP3RsibO9Q8yF2ztyflcJ.jpg",
    description: "Festival to honor spiritual and academic teachers.",
  },
  {
    name: "Nag Panchami",
    date: "July/August",
    image: "https://goodmorningimageshd.com/wp-content/uploads/Happy-Naag-Panchami-Animated-Wallpaper.jpg",
    description: "Worship of serpent gods.",
  },
  {
    name: "Bonalu",
    date: "July/August",
    image: "https://files.prokerala.com/news/photos/imgs/1200/people-participate-in-bonalu-celebrations-in-724073.jpg",
    description: "Festival honoring Goddess Mahakali in Telangana.",
  },
  // August
  {
    name: "Raksha Bandhan",
    date: "August",
    image: "https://images.herzindagi.info/image/2023/Aug/raksha-bandhan-in-tamil.jpg",
    description: "Celebration of brother-sister bond with rakhi tying.",
    whyCelebrated: "Raksha Bandhan celebrates the sacred bond between brothers and sisters. The festival is based on the belief that when a sister ties a rakhi (sacred thread) on her brother's wrist, she prays for his well-being, and he promises to protect her throughout life. It symbolizes love, care, and protection in sibling relationships.",
    traditions: [
      "Sisters tying rakhi on brothers' wrists",
      "Brothers giving gifts and money to sisters",
      "Performing aarti and applying tilaka",
      "Sharing sweets and festive meals",
      "Exchange of blessings and promises",
      "Family gatherings and celebrations",
      "Cousins and close friends also participate",
      "Special prayers for brothers' long life"
    ],
    regions: ["North India (major)", "Central India", "Western India", "Rajasthan", "Gujarat"],
    significance: "The festival strengthens family bonds, emphasizes the importance of protection and care, and celebrates the unique brother-sister relationship in Indian culture.",
    duration: "1 day",
    popularFoods: ["Kaju Katli", "Rasgulla", "Ghevar", "Coconut laddu", "Traditional sweets"],
    colors: ["Red", "Yellow", "Golden", "Pink", "Orange"]
  },
  {
    name: "Janmashtami",
    date: "August",
    image: "https://tse4.mm.bing.net/th/id/OIP.DQ5cNnli-CgMIQl7eMnrxQHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Celebration of Lord Krishna’s birth.",
  },
  {
    name: "Onam",
    date: "August/September",
    image: "https://images.astroyogi.com/astroyogi2017/english/images/astrology/banner/festival-onam.webp",
    description: "Kerala’s harvest festival honoring King Mahabali.",
  },
  // September
  {
    name: "Ganesh Chaturthi",
    date: "September",
    image: "https://www.visittnt.com/blog/wp-content/uploads/2019/08/Ganesh-festival.jpg",
    description: "Festival celebrating Lord Ganesha’s birthday.",
  },
  {
    name: "Navratri",
    date: "September/October",
    image: "https://tse4.mm.bing.net/th/id/OIP.8XDf2EmxRN8ZuJQMupz6MAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Nine-night festival worshipping Goddess Durga.",
  },
  {
    name: "Pitru Paksha",
    date: "September",
    image: "https://images.astroyogi.com/astroyogi2017/english/images/astrology/banner/festival-pitra-paksha.webp",
    description: "Period to honor ancestors with offerings.",
  },
  // October
  {
    name: "Durga Puja",
    date: "October",
    image: "https://img-cdn.publive.online/fit-in/1200x675/odishatv/media/media_files/2025/09/29/durga-puja-2025-bundelkhands-shivani-dham-inspires-jaw-dropping-replica-in-kolkata-2025-09-29-15-54-47.jpg",
    description: "Celebration honoring Goddess Durga’s victory over evil.",
  },
  {
    name: "Dussehra",
    date: "October",
    image: "https://tse1.mm.bing.net/th/id/OIP.daIC5i9QNEoNeiSMB1tHcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Festival celebrating Lord Rama’s victory over Ravana.",
  },
  {
    name: "Karva Chauth",
    date: "October",
    image: "https://images.squarespace-cdn.com/content/v1/5b4e8a4b12b13f70b2122801/1571282741344-C4WPSMYH75XV6PKIDSQJ/KARVACHAUTH2.jpg",
    description: "Fasting ritual by married women for husband's long life.",
  },
  // November
  {
    name: "Diwali",
    date: "October/November",
    image: "https://static.tnn.in/photo/msid-94777187,updatedat-1665465849976,width-1280,height-720,resizemode-75/94777187.jpg",
    description: "Festival of lights, symbolizing victory of light over darkness.",
    whyCelebrated: "Diwali commemorates Lord Rama's return to Ayodhya after 14 years of exile and defeating Ravana. It celebrates the victory of light over darkness, good over evil, and knowledge over ignorance. Different regions celebrate various legends including Goddess Lakshmi's blessing and Lord Krishna's victory over Narakasura.",
    traditions: [
      "Lighting diyas (oil lamps) and candles throughout homes",
      "Creating beautiful rangoli designs at entrances",
      "Bursting fireworks and crackers",
      "Exchanging gifts and sweets with family and friends",
      "Worshipping Goddess Lakshmi for prosperity",
      "Cleaning and decorating homes",
      "Wearing new clothes and jewelry"
    ],
    regions: ["All over India", "Nepal", "Sri Lanka", "Malaysia", "Singapore", "Trinidad", "Fiji"],
    significance: "Diwali represents the triumph of light over darkness and the spiritual victory of good over evil. It's also associated with wealth, prosperity, and new beginnings. The festival brings families together and strengthens community bonds.",
    duration: "5 days (Dhanteras to Bhai Dooj)",
    popularFoods: ["Laddu", "Barfi", "Samosa", "Kaju Katli", "Gulab Jamun", "Chakli", "Shakarpare"],
    colors: ["Gold", "Red", "Yellow", "Orange", "White", "Bright colors for rangoli"]
  },
  {
    name: "Govardhan Puja",
    date: "November",
    image: "https://i.timesnowhindi.com/stories/Govardhan_Puja_0.jpg",
    description: "Celebration of Lord Krishna’s lifting of Govardhan hill.",
  },
  {
    name: "Bhai Dooj",
    date: "November",
    image: "https://img.freepik.com/premium-vector/happy-bhai-dooj-indian-festival-celebration-sister-pray-brother-protection-greeting-card-design_981400-212.jpg?w=2000",
    description: "Festival celebrating sibling love, similar to Raksha Bandhan.",
  },
  // December
  {
    name: "Gita Jayanti",
    date: "December",
    image: "https://images.ganeshaspeaks.com/Content-OtherImages/gita-jayanti-21-750.webp",
    description: "Celebration of the day Bhagavad Gita was revealed to Arjuna.",
  },
  {
    name: "Margashirsha Ekadashi",
    date: "December",
    image: "https://tse2.mm.bing.net/th/id/OIP.loedpvtXkm9nfsxOQU63aQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Ekadashi observed for spiritual growth and penance.",
  },
  {
    name: "Christmas",
    date: "December 25",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*rwXrkO2gTD9nfnGhUQdSQw.jpeg",
    description:
      "Though primarily Christian, it is widely celebrated across India.",
  },
];

const Festivals = () => {
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="font-semibold">Festivals Calendar</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Celebrate India's Vibrant Festivals
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the colors, traditions, and joy of India's diverse
              cultural celebrations throughout the year.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.map((festival, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-2 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedFestival(festival)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-medium">{festival.date}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <Info className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{festival.name}</h3>
                  <p className="text-muted-foreground text-sm">
                    {festival.description}
                  </p>
                  <div className="mt-4 flex items-center text-primary text-sm font-medium">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Click to explore
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Festival Details Modal */}
      <Dialog open={!!selectedFestival} onOpenChange={() => setSelectedFestival(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          {selectedFestival && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  {selectedFestival.name}
                </DialogTitle>
              </DialogHeader>
              
              <ScrollArea className="max-h-[70vh] pr-4">
                <div className="space-y-6">
                  {/* Festival Image */}
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <img
                      src={selectedFestival.image}
                      alt={selectedFestival.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-lg font-semibold">{selectedFestival.date}</p>
                    </div>
                  </div>

                  {/* Why Celebrated */}
                  {selectedFestival.whyCelebrated && (
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Heart className="w-5 h-5 text-red-500" />
                        Why is it Celebrated?
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedFestival.whyCelebrated}
                      </p>
                    </div>
                  )}

                  {/* Significance */}
                  {selectedFestival.significance && (
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        Cultural Significance
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedFestival.significance}
                      </p>
                    </div>
                  )}

                  {/* Traditions */}
                  {selectedFestival.traditions && selectedFestival.traditions.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-500" />
                        Traditions & Customs
                      </h3>
                      <div className="grid gap-2">
                        {selectedFestival.traditions.map((tradition, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <p className="text-gray-700">{tradition}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Duration and Regions */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {selectedFestival.duration && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          <Clock className="w-5 h-5 text-blue-500" />
                          Duration
                        </h3>
                        <Badge variant="secondary" className="text-sm">
                          {selectedFestival.duration}
                        </Badge>
                      </div>
                    )}

                    {selectedFestival.regions && selectedFestival.regions.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-green-500" />
                          Celebrated In
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedFestival.regions.map((region, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {region}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Popular Foods */}
                  {selectedFestival.popularFoods && selectedFestival.popularFoods.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold">Traditional Foods</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedFestival.popularFoods.map((food, index) => (
                          <Badge key={index} className="bg-orange-100 text-orange-800 hover:bg-orange-200">
                            {food}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Festival Colors */}
                  {selectedFestival.colors && (
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold">Associated Colors</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedFestival.colors.map((color, index) => (
                          <Badge key={index} className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800">
                            {color}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="flex justify-end pt-4">
                <Button onClick={() => setSelectedFestival(null)}>
                  Close
                </Button>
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
