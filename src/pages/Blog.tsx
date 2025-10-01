import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BookOpen } from "lucide-react";

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">Cultural Stories</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Heritage Stories & Blog</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Read fascinating stories about India's culture and heritage - Coming Soon!
          </p>
          <div className="bg-muted/30 rounded-2xl p-12 max-w-4xl mx-auto">
            <p className="text-lg">
              The blog section featuring cultural stories, traditions, and heritage insights will be available here.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
