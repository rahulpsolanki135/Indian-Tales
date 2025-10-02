import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BookOpen } from "lucide-react";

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
