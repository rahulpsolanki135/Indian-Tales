import Navigation f  {
    id: 3,
    title: "Dandiya Raas:   {
    id: 1,
    title: "The Timeless Art of Warli Painting: Sacred Stories on Walls",
    summary: "Discover how tribal artists of Maharashtra transform simple rice paste and natural pigments into profound narratives of life, nature, and spirituality that have survived over 3000 years.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center",
    author: "Dr. Priya Sharma",
    date: "October 1, 2024",
    readTime: "8 min read",
    category: "Traditional Arts",
    tags: ["Warli", "Maharashtra", "Tribal Art", "Ancient Traditions"],
    featured: true
  },
  {
    id: 2,
    title: "Sounds of the Soul: Folk Music Traditions Across India",
    summary: "Journey through the melodious landscapes of Indian folk music, from the haunting Baul songs of Bengal to the energetic Bhangra beats of Punjab, preserving stories in every note.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&crop=center",
    author: "Ravi Krishnamurthy",
    date: "September 28, 2024",
    readTime: "10 min read",
    category: "Music & Culture",
    tags: ["Folk Music", "Cultural Heritage", "Traditional Instruments"],
    featured: true
  },ce of Devotion and Joy",
    summary: "Explore the spiritual significance and cultural celebration of Dandiya Raas, where colorful sticks become instruments of devotion and community bonding during Navratri festivities.",
    image: "https://images.unsplash.com/photo-1524338198850-8a2ff63aaceb?w=600&h=400&fit=crop&crop=center",
    author: "Meera Patel",
    date: "September 25, 2024",
    readTime: "6 min read",
    category: "Festivals & Dance",
    tags: ["Dandiya", "Navratri", "Gujarat", "Folk Dance"],
    featured: true
  },
  {
    id: 4,
    title: "The Ancient Science of Ayurveda: Healing Through Natural Wisdom",
    summary: "Uncover the 5000-year-old healing system that balances mind, body, and spirit through natural remedies, diet, and lifestyle practices rooted in Indian philosophy.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop&crop=center",
    author: "Dr. Vikash Chandra",
    date: "September 22, 2024",
    readTime: "12 min read",
    category: "Traditional Medicine",
    tags: ["Ayurveda", "Healing", "Ancient Science", "Wellness"],
    featured: false
  },
  {
    id: 5,
    title: "Khadi: The Fabric of Freedom and Sustainability",
    summary: "From Gandhi's spinning wheel to modern sustainable fashion, discover how Khadi represents India's journey towards self-reliance and environmental consciousness.",
    image: "https://images.unsplash.com/photo-1586295166042-b265f1ba57b6?w=600&h=400&fit=crop&crop=center",
    author: "Anjali Verma",
    date: "September 18, 2024",
    readTime: "7 min read",
    category: "Heritage Crafts",
    tags: ["Khadi", "Sustainability", "Gandhi", "Textiles"],
    featured: false
  },
  {
    id: 6,
    title: "Temple Architecture: Divine Geometry in Stone",
    summary: "Marvel at the mathematical precision and spiritual symbolism embedded in Indian temple architecture, where every pillar, sculpture, and space serves a sacred purpose.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=400&fit=crop&crop=center",
    author: "Prof. Rajesh Kumar",
    date: "September 15, 2024",
    readTime: "15 min read",
    category: "Architecture",
    tags: ["Temples", "Architecture", "Sacred Geometry", "Heritage"],
    featured: false
  }
];

const categories = [
  { name: "Traditional Arts", count: 24, color: "bg-red-100 text-red-700" },
  { name: "Music & Culture", count: 18, color: "bg-blue-100 text-blue-700" },
  { name: "Festivals & Dance", count: 15, color: "bg-purple-100 text-purple-700" },
  { name: "Heritage Crafts", count: 22, color: "bg-green-100 text-green-700" },
  { name: "Architecture", count: 12, color: "bg-amber-100 text-amber-700" },
  { name: "Traditional Medicine", count: 8, color: "bg-teal-100 text-teal-700" }
];omponents/Navigation";
import Footer from "@/components/Footer";
import { BookOpen, Calendar, Clock, User, ArrowRight, Tag, Heart, Share2, Sparkles } from "lucide-react";

const featuredStories = [
  {
    id: 1,
    title: "The Art of Warli Painting: Tradition in Every Stroke",
    summary:
      "Explore the intricate patterns and stories behind Warli paintings, an ancient tribal art form from Maharashtra.",
    image: "/images/warli-painting.jpg",
  },
  {
    id: 2,
    title: "Folk Music Traditions of India’s Tribal Communities",
    summary:
      "Discover the soulful sounds and instruments that define the music of India’s diverse tribes.",
    image: "/images/tribal-music.jpg",
  },
  {
    id: 3,
    title: "The Spirit of the Dandiya Dance and Its Cultural Roots",
    summary:
      "Learn about the vibrant Dandiya dance and its origins in Gujarat’s folk culture.",
    image: "/images/dandiya-dance.jpg",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navigation />

      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full mb-6 mx-auto max-w-max">
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold text-lg text-amber-700">Cultural Stories</span>
          </div>

          <h1 className="text-5xl font-extrabold mb-8 text-yellow-900">
            Heritage Stories & Blog
          </h1>
          <p className="text-xl text-yellow-800 max-w-3xl mx-auto mb-12">
            Dive into fascinating stories, traditions, and heritage insights of India’s rich culture.
            Discover ancient arts, folk tales, music, and much more.
          </p>

          <div className="space-y-16 max-w-5xl mx-auto">
            {featuredStories.map((story) => (
              <div
                key={story.id}
                className="bg-white shadow-md rounded-3xl p-8 flex flex-col md:flex-row items-center md:items-start gap-6"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="rounded-2xl w-full md:w-64 object-cover"
                />
                <div className="text-left max-w-xl">
                  <h2 className="text-2xl font-semibold mb-3 text-green-800">
                    {story.title}
                  </h2>
                  <p className="text-lg text-yellow-900 mb-4">
                    {story.summary}
                  </p>
                  <button className="text-green-700 font-semibold hover:underline">
                    Read More &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-yellow-100 rounded-2xl p-12 max-w-4xl mx-auto text-center text-lg text-yellow-900">
            <p>
              Stay tuned for more engaging stories and features on India’s tribal arts, folk traditions,
              and cultural heritage.
            </p>
            <p className="mt-4 font-semibold text-green-800">
              Subscribe to our newsletter for updates.
            </p>
            {/* Newsletter form can be added here */}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Blog;
