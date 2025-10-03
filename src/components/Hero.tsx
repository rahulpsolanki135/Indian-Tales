import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
const heroSlides = [
  {
    id: 1,
    titleKey: 'hero.slide1_title',
    subtitleKey: 'hero.slide1_sub',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920&q=80'
  },
  {
    id: 2,
    titleKey: 'hero.slide2_title',
    subtitleKey: 'hero.slide2_sub',
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=1920&q=80'
  },
  {
    id: 3,
    titleKey: 'hero.slide3_title',
    subtitleKey: 'hero.slide3_sub',
    image: 'https://images.unsplash.com/photo-1609920658906-8223bd289001?w=1920&q=80'
  },
  {
    id: 4,
    titleKey: 'hero.slide4_title',
    subtitleKey: 'hero.slide4_sub',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&q=80'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden mt-16">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-white animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                {t(slide.titleKey)}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                {t(slide.subtitleKey)}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="hero-gradient text-white shadow-lg hover:shadow-[var(--shadow-glow)]"
                  onClick={() => navigate('/states')}
                >
                  {t('hero.explore')}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                  onClick={() => navigate('/ARVR')}
                >
                  {t('hero.virtual')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
