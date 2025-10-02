import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Camera } from "lucide-react";

const sampleImages = [
  { src: "/images/art1.jpg", alt: "Traditional Art 1", title: "Tribal Painting" },
  { src: "/images/art2.jpg", alt: "Traditional Art 2", title: "Handwoven Craft" },
  { src: "/images/art3.jpg", alt: "Photography 1", title: "Cultural Festival" },
  { src: "/images/art4.jpg", alt: "Photography 2", title: "Village Portrait" },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 bg-turquoise/10 text-turquoise px-5 py-2 rounded-full mb-4">
            <Camera className="w-5 h-5" />
            <span className="font-semibold">Digital Gallery</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 animate-fadeIn">
            Art & Photography Gallery
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Explore traditional art, crafts, and cultural treasures - Coming Soon!
          </p>
          <div className="bg-muted/30 rounded-2xl p-10 max-w-4xl mx-auto mb-12 shadow-md">
            <p className="text-lg mb-6">
              The digital gallery featuring traditional art, photography, and cultural exhibitions will be available here.
            </p>
            <button className="bg-turquoise text-white px-6 py-3 rounded-full font-semibold hover:bg-turquoise-dark transition">
              Notify Me When Live
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {sampleImages.map(({ src, alt, title }) => (
              <div
                key={alt}
                className="overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-xl"
                title={title}
              >
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="bg-white p-4">
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
