import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { BookOpen, Sparkles, ArrowRight, Heart, User, Calendar, Clock, Share2 } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  summary: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  featured: boolean;
}

const featuredStories: Story[] = [
  {
    id: 1,
    title: "The Vibrant Art of Madhubani Painting: A Journey Through Bihar's Heritage",
    summary: "Explore the intricate world of Madhubani painting, where every stroke tells a story of tradition, mythology, and the rich cultural heritage of Bihar. From its origins in ancient times to its modern revival, discover how this folk art continues to captivate hearts worldwide.",
    image: "https://th.bing.com/th/id/OIP.4LeoGbHeFZnVIBhi_wlZrAHaEh?w=304&h=186&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Priya Sharma",
    date: "Nov 15, 2024",
    readTime: "8 min read",
    category: "Traditional Arts",
    tags: ["madhubani", "bihar", "folk-art", "painting", "heritage"],
    featured: true
  },
  {
    id: 2,
    title: "Folk Music Traditions of India's Tribal Communities",
    summary: "Discover the soulful sounds and instruments that define the music of India's diverse tribes. From the haunting melodies of the Baul singers to the rhythmic beats of tribal drums, explore how music serves as the heartbeat of indigenous communities.",
    image: "https://th.bing.com/th/id/OIP.nzl30hMtwmGs4yPC_I8ctQHaDm?w=342&h=170&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Dr. Rajesh Kumar",
    date: "Nov 10, 2024",
    readTime: "12 min read",
    category: "Music & Culture",
    tags: ["tribal-music", "folk-songs", "traditional-instruments", "cultural-heritage"],
    featured: true
  },
  {
    id: 3,
    title: "The Spirit of the Dandiya Dance and Its Cultural Roots",
    summary: "Learn about the vibrant Dandiya dance and its origins in Gujarat's folk culture. Dive into the stories behind the colorful sticks, the traditional costumes, and the festival celebrations that bring communities together in joyous harmony.",
    image: "https://th.bing.com/th/id/OIP.AJqat2vM9h_baSxDwEieiwHaE8?w=267&h=180&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Meera Patel",
    date: "Nov 5, 2024",
    readTime: "6 min read",
    category: "Festivals & Dance",
    tags: ["dandiya", "gujarat", "navratri", "folk-dance", "festivals"],
    featured: false
  },
  {
    id: 4,
    title: "Ancient Ayurvedic Wisdom: Traditional Medicine Practices of India",
    summary: "Journey through the ancient science of Ayurveda and discover how traditional Indian medicine continues to heal and inspire wellness practices worldwide. Explore the profound connection between nature, mind, and body in this holistic healing system.",
    image: "https://th.bing.com/th/id/OIP.4Sc8vc9CDWni16R5-A1B0AHaEc?w=305&h=183&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Dr. Anita Verma",
    date: "Oct 28, 2024",
    readTime: "10 min read",
    category: "Traditional Medicine",
    tags: ["ayurveda", "traditional-medicine", "herbs", "wellness", "ancient-wisdom"],
    featured: false
  },
  {
    id: 5,
    title: "The Intricate Art of Indian Handloom Weaving",
    summary: "Discover the timeless craft of handloom weaving that has been passed down through generations. From the silk weavers of Varanasi to the cotton artisans of Bengal, explore how these skilled craftspeople keep India's textile heritage alive.",
    image: "https://th.bing.com/th/id/OIP.AtmEJgjC0hcyimidJtqgPgHaEA?w=289&h=180&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Kavita Singh",
    date: "Oct 20, 2024",
    readTime: "9 min read",
    category: "Heritage Crafts",
    tags: ["handloom", "weaving", "textiles", "crafts", "traditional-skills"],
    featured: false
  },
  {
    id: 6,
    title: "Temple Architecture: Divine Geometry and Sacred Spaces",
    summary: "Explore the magnificent temple architecture of India, where every pillar, carving, and dome represents centuries of spiritual devotion and architectural mastery. Discover the sacred geometry and symbolic meanings behind these divine structures.",
    image: "https://th.bing.com/th/id/OIP.5hNNc1O1vzOxnwQWuTYAJAAAAA?w=179&h=182&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Prof. Suresh Pillai",
    date: "Oct 15, 2024",
    readTime: "11 min read",
    category: "Architecture",
    tags: ["temple-architecture", "sacred-geometry", "spirituality", "heritage-buildings"],
    featured: false
  },
  {
    id: 7,
    title: "The Graceful World of Indian Classical Dance: Bharatanatyam's Sacred Journey",
    summary: "Step into the divine realm of Bharatanatyam, where every gesture speaks a language of devotion and every movement tells stories of gods and goddesses. Discover how this ancient dance form from Tamil Nadu continues to enchant audiences with its perfect blend of spirituality, artistry, and cultural expression.",
    image: "https://th.bing.com/th/id/OIP.rx0L5owm6dOIo4XU806ucgHaFY?w=186&h=135&c=7&r=0&o=7&cb=12&dpr=1.8&pid=1.7&rm=3",
    author: "Lakshmi Devi",
    date: "Dec 2, 2024",
    readTime: "9 min read",
    category: "Classical Arts",
    tags: ["bharatanatyam", "classical-dance", "tamil-nadu", "spirituality", "performing-arts"],
    featured: true
  }
];

const categories = [
  { name: "Traditional Arts", count: 1, color: "bg-red-100 text-red-700" },
  { name: "Music & Culture", count: 1, color: "bg-blue-100 text-blue-700" },
  { name: "Festivals & Dance", count: 1, color: "bg-purple-100 text-purple-700" },
  { name: "Classical Arts", count: 1, color: "bg-pink-100 text-pink-700" },
  { name: "Traditional Medicine", count: 1, color: "bg-teal-100 text-teal-700" },
  { name: "Heritage Crafts", count: 1, color: "bg-green-100 text-green-700" },
  { name: "Architecture", count: 1, color: "bg-amber-100 text-amber-700" }
];

const Blog = () => {
  const featuredArticles = featuredStories.filter(story => story.featured);
  const regularArticles = featuredStories.filter(story => !story.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <Navigation />

      {/* Hero Section */}
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-orange-100 text-orange-700 px-6 py-3 rounded-full mb-6">
              <BookOpen className="w-6 h-6" />
              <span className="font-semibold text-lg">Heritage Chronicles</span>
              <Sparkles className="w-5 h-5" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Stories of India's Soul
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Dive deep into the rich tapestry of Indian culture, traditions, and heritage. 
              Discover untold stories, ancient wisdom, and living traditions that define our incredible civilization.
            </p>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category, index) => (
                <div key={index} className={`${category.color} px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:scale-105 transition-transform`}>
                  {category.name} ({category.count})
                </div>
              ))}
            </div>
          </div>

          {/* Featured Articles */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Stories</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {featuredArticles.map((story, index) => (
                <article key={story.id} className={`group cursor-pointer ${index === 0 ? 'col-span-1 lg:col-span-2 xl:col-span-1' : ''}`}>
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                    <div className="relative">
                      <img
                        src={story.image}
                        alt={story.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          story.category === 'Traditional Arts' ? 'bg-red-100 text-red-700' :
                          story.category === 'Music & Culture' ? 'bg-blue-100 text-blue-700' :
                          story.category === 'Festivals & Dance' ? 'bg-purple-100 text-purple-700' :
                          story.category === 'Classical Arts' ? 'bg-pink-100 text-pink-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {story.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 cursor-pointer" />
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{story.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{story.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{story.readTime}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                        {story.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                        {story.summary}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {story.tags?.slice(0, 3).map((tag, tagIndex) => (
                          <span key={tagIndex} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <button className="flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all">
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <Share2 className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Regular Articles */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">More Heritage Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((story) => (
                <article key={story.id} className="group cursor-pointer">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className="relative">
                      <img
                        src={story.image}
                        alt={story.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          story.category === 'Traditional Medicine' ? 'bg-teal-100 text-teal-700' :
                          story.category === 'Heritage Crafts' ? 'bg-green-100 text-green-700' :
                          story.category === 'Architecture' ? 'bg-amber-100 text-amber-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {story.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                        <span>{story.author}</span>
                        <span>•</span>
                        <span>{story.readTime}</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                        {story.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {story.summary}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {story.tags?.slice(0, 2).map((tag, tagIndex) => (
                            <span key={tagIndex} className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <ArrowRight className="w-4 h-4 text-orange-600 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-12 text-center text-white">
            <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl font-bold mb-4">Stay Connected with Heritage</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Get the latest stories, cultural insights, and heritage discoveries delivered to your inbox. 
              Join our community of culture enthusiasts.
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
                onClick={() => alert("Thank you! Welcome to our heritage community!")}
              >
                Subscribe
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            <div className="text-sm opacity-75 mt-4">
              📚 Join 25,000+ heritage enthusiasts • 🎁 Get exclusive cultural content
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Blog;