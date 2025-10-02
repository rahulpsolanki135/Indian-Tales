import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const festivals = [
  // January
  {
    name: "Makar Sankranti",
    date: "January 14",
    image: "https://imgeng.jagran.com/images/2023/jan/makarsankrantikites1673591360257.jpg",
    description: "Harvest festival marking the sun's transition into Capricorn.",
  },
  {
    name: "Pongal",
    date: "January 14-17",
    image: "https://auxiliumcollege.ac.in/uploads/gallery/pongal-celebration-2023/4.jpg",
    description: "Four-day Tamil harvest festival with traditional food and celebrations.",
  },
  {
    name: "Vasant Panchami",
    date: "January/February",
    image: "https://www.jagranimages.com/images/2020/jan/basant1580272618401.jpg",
    description: "Goddess Saraswati worship marking arrival of spring and knowledge.",
  },
  // February
  {
    name: "Mahashivratri",
    date: "February/March",
    image: "https://images.unsplash.com/photo-1543828344-8a5b8f0462a8?w=800&q=80",
    description: "Night dedicated to Lord Shiva with fasting and prayers.",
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
  },
  // March
  {
    name: "Holi",
    date: "March",
    image: "https://cdn.pixabay.com/photo/2024/03/16/08/06/happy-holi-hai-8636532_1280.jpg",
    description: "Festival of colors celebrating spring, love, and the victory of good over evil.",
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
                className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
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
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{festival.name}</h3>
                  <p className="text-muted-foreground text-sm">
                    {festival.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Festivals;
