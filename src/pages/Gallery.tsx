import { useMemo, useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Camera, Filter, Search, Share2, Sparkles, Trophy, Gift, Compass, Eye, Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { QuestService } from "@/services/questService";
import { CollectionService } from "@/services/collectionService";
import { CharacterService } from "@/services/characterService";
import { Artifact, StoryScroll } from "@/types/game";
import { useNavigate } from "react-router-dom";

// Local quest interface for gallery-specific quests
interface LocalQuest {
  id: string;
  title: string;
  description: string;
  type: 'artisan' | 'discovery';
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  requirements: { minLevel: number };
  objectives: string[];
  progress: { completed: number; total: number };
}

type GalleryCategory =
  | "All"
  | "Art"
  | "Craft"
  | "Architecture"
  | "Photography";

type GalleryItem = {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, "All">;
  imageUrl: string;
  location: string;
  region?: string;
  era?: string;
  tags: string[];
};

const galleryItems: GalleryItem[] = [
  {
    id: "taj-mahal-dawn",
    title: "Taj Mahal at Dawn",
    description:
      "Soft morning light reveals the intricate marble inlay work of India's most celebrated monument.",
    category: "Architecture",
    imageUrl: "/assets/cities/tajmahal.jpg",
    location: "Agra, Uttar Pradesh",
    era: "17th Century",
    tags: ["Mughal", "World Heritage", "Symmetry"],
  },
  {
    id: "varanasi-ghats",
    title: "Serenity of Varanasi Ghats",
    description:
      "Evening aarti rituals along the Ganges showcasing ancient traditions that continue to thrive.",
    category: "Photography",
    imageUrl: "/assets/cities/varanasi.jpg",
    location: "Varanasi, Uttar Pradesh",
    tags: ["Spirituality", "River", "Festival"],
  },
  {
    id: "swaminarayan-detail",
    title: "Swaminarayan Mandir Carvings",
    description:
      "Hand-carved sandstone pillars depicting mythological narratives with extraordinary precision.",
    category: "Art",
    imageUrl: "/assets/cities/swaminarayan.jpg",
    location: "Ahmedabad, Gujarat",
    tags: ["Temple", "Stone Carving", "Devotional"],
  },
  {
    id: "ajanta-mural",
    title: "Ajanta Cave Mural",
    description:
      "A restored fresco illustrating the Jataka tales with vivid natural pigments and delicate linework.",
    category: "Art",
    imageUrl: "/assets/heritage/ajanta-caves.jpg",
    location: "Aurangabad, Maharashtra",
    era: "2nd Century BCE",
    tags: ["Buddhist", "Fresco", "Narrative"],
  },
  {
    id: "ellora-sculpture",
    title: "Ellora Kailasa Sculpture",
    description:
      "Bas-relief sculpture from the monolithic Kailasa temple, capturing mythic motion in stone.",
    category: "Craft",
    imageUrl: "/assets/heritage/ellora-caves.jpg",
    location: "Aurangabad, Maharashtra",
    tags: ["Rock-cut", "Shaivite", "UNESCO"],
  },
  {
    id: "agra-fort-perspective",
    title: "Perspective of Agra Fort",
    description:
      "Geometric arches and red sandstone textures create a rhythmic play of light and shadow.",
    category: "Architecture",
    imageUrl: "/assets/heritage/agra-fort.jpg",
    location: "Agra, Uttar Pradesh",
    tags: ["Fort", "Mughal", "Arches"],
  },
  {
    id: "festival-dance",
    title: "Classical Dance Performance",
    description:
      "Graceful Bharatanatyam movements celebrating seasonal harvest with vibrant costumes and storytelling.",
    category: "Photography",
    imageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
    location: "Chennai, Tamil Nadu",
    tags: ["Dance", "Festival", "Culture"],
  },
  {
    id: "handloom-weaves",
    title: "Handloom Weaves in Progress",
    description:
      "Artisans crafting intricate patterns on traditional looms showcasing centuries-old weaving practices.",
    category: "Craft",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    location: "Bhuj, Gujarat",
    tags: ["Textile", "Artisan", "Handmade"],
  },
];

const categories: GalleryCategory[] = [
  "All",
  "Art",
  "Craft",
  "Architecture",
  "Photography",
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Game state
  const [availableQuests, setAvailableQuests] = useState<LocalQuest[]>([]);
  const [userLevel, setUserLevel] = useState(1);
  const [collectedArtifacts, setCollectedArtifacts] = useState<Artifact[]>([]);
  const [collectedScrolls, setCollectedScrolls] = useState<StoryScroll[]>([]);
  const [showQuestDialog, setShowQuestDialog] = useState(false);
  const [activeQuest, setActiveQuest] = useState<LocalQuest | null>(null);
  const [discoveredItems, setDiscoveredItems] = useState<string[]>([]);
  const userId = "current-user"; // In real app, get from auth

  useEffect(() => {
    loadGameData();
  }, []);

  const loadGameData = async () => {
    try {
      const [profile, collection] = await Promise.all([
        CharacterService.getCharacterProfile(userId),
        CollectionService.getUserCollection(userId)
      ]);
      
      setUserLevel(profile.level);
      setCollectedArtifacts(collection.artifacts);
      setCollectedScrolls(collection.storyScrolls);
      
      // Mock discovered items from localStorage
      const discovered = localStorage.getItem('discovered-gallery-items');
      if (discovered) {
        setDiscoveredItems(JSON.parse(discovered));
      }
    } catch (error) {
      console.error('Failed to load game data:', error);
    }
  };

  const collectArtifact = async (item: GalleryItem) => {
    if (collectedArtifacts.some(a => a.id === item.id)) {
      toast({
        title: "Already Collected",
        description: "You've already added this artifact to your collection!"
      });
      return;
    }

    try {
      const artifact: Artifact = {
        id: item.id,
        name: item.title,
        description: item.description,
        period: item.era || 'Modern',
        origin: item.region || item.location || 'Unknown',
        image: item.imageUrl,
        rarity: Math.random() > 0.7 ? 'rare' : 'common',
        discoveredAt: new Date()
      };

      await CollectionService.addArtifact(userId, artifact);
      
      // Award XP based on artifact rarity
      const xpReward = artifact.rarity === 'rare' ? 80 : 50;
      await CharacterService.awardXP(userId, xpReward, 'arts');
      
      setCollectedArtifacts(prev => [...prev, artifact]);
      toast({
        title: "Artifact Collected! 🏺",
        description: `${item.title} added to your collection! +${xpReward} Arts XP`
      });

      // Check for quest progress
      await checkQuestProgress('collect_artifacts');
    } catch (error) {
      console.error('Failed to collect artifact:', error);
      toast({
        title: "Collection Failed",
        description: "Unable to add artifact to collection. Please try again.",
        variant: "destructive"
      });
    }
  };

  const discoverStoryScroll = async (item: GalleryItem) => {
    if (collectedScrolls.some(s => s.id === item.id)) {
      toast({
        title: "Story Already Known",
        description: "You've already discovered this cultural story!"
      });
      return;
    }

    try {
      const storyScroll: StoryScroll = {
        id: item.id,
        title: `Story of ${item.title}`,
        content: `Deep within the cultural heritage of India lies the fascinating story of ${item.title}. ${item.description}`,
        category: 'historical_tale',
        region: item.region || item.location || 'Pan-Indian',
        characters: [item.title],
        moralLesson: `The story of ${item.title} teaches us about India's rich cultural heritage.`,
        unlockedAt: new Date()
      };

      await CollectionService.addStoryScroll(userId, storyScroll);
      
      // Award XP for cultural knowledge
      const xpReward = 70; // Base reward for story discovery
      await CharacterService.awardXP(userId, xpReward, 'arts');
      
      setCollectedScrolls(prev => [...prev, storyScroll]);
      toast({
        title: "Story Discovered! 📜",
        description: `Cultural story unlocked! +${xpReward} Culture XP`
      });

      // Mark as discovered
      const newDiscovered = [...discoveredItems, item.id];
      setDiscoveredItems(newDiscovered);
      localStorage.setItem('discovered-gallery-items', JSON.stringify(newDiscovered));

      // Check for quest progress
      await checkQuestProgress('discover_stories');
    } catch (error) {
      console.error('Failed to discover story:', error);
      toast({
        title: "Discovery Failed",
        description: "Unable to discover story. Please try again.",
        variant: "destructive"
      });
    }
  };

  const startArtisanQuest = async (questType: 'craftsman' | 'artist' | 'cultural_explorer') => {
    try {
      const questData = {
        craftsman: {
          id: `quest-craftsman-${Date.now()}`,
          title: "Master Craftsman's Journey",
          description: "Explore traditional crafts and collect artisan artifacts to understand ancient techniques.",
          type: 'artisan' as const,
          difficulty: 'medium' as const,
          xpReward: 150,
          requirements: { minLevel: 3 },
          objectives: [
            "Collect 5 traditional craft artifacts",
            "Discover 3 artisan story scrolls",
            "Explore handicrafts category items"
          ],
          progress: { completed: 0, total: 3 }
        },
        artist: {
          id: `quest-artist-${Date.now()}`,
          title: "Cultural Artist's Path",
          description: "Immerse yourself in India's artistic heritage through paintings, sculptures, and visual arts.",
          type: 'discovery' as const,
          difficulty: 'easy' as const,
          xpReward: 120,
          requirements: { minLevel: 2 },
          objectives: [
            "View 10 art and painting items",
            "Collect 3 artistic artifacts",
            "Discover 2 art-related stories"
          ],
          progress: { completed: 0, total: 3 }
        },
        cultural_explorer: {
          id: `quest-explorer-${Date.now()}`,
          title: "Cultural Heritage Explorer",
          description: "Become a comprehensive explorer of India's diverse cultural expressions.",
          type: 'discovery' as const,
          difficulty: 'hard' as const,
          xpReward: 200,
          requirements: { minLevel: 5 },
          objectives: [
            "Explore all gallery categories",
            "Collect artifacts from 4+ regions",
            "Discover 8+ cultural stories",
            "Complete 15+ item interactions"
          ],
          progress: { completed: 0, total: 4 }
        }
      };

      const quest = questData[questType];
      
      setActiveQuest(quest);
      setShowQuestDialog(true);
      
      toast({
        title: "Quest Started! 🎯",
        description: `${quest.title} has begun. Check your objectives and start exploring!`
      });
    } catch (error) {
      console.error('Failed to start quest:', error);
      toast({
        title: "Quest Start Failed",
        description: "Unable to start quest. Please try again.",
        variant: "destructive"
      });
    }
  };

  const checkQuestProgress = async (action: string) => {
    try {
      // Simplified quest progress for local quest system
      if (activeQuest) {
        let progressMade = false;
        
        if (action === 'collect_artifacts' && activeQuest.type === 'artisan') {
          activeQuest.progress.completed = Math.min(activeQuest.progress.completed + 1, activeQuest.progress.total);
          progressMade = true;
        } else if (action === 'discover_stories' && activeQuest.type === 'discovery') {
          activeQuest.progress.completed = Math.min(activeQuest.progress.completed + 1, activeQuest.progress.total);
          progressMade = true;
        }
        
        if (progressMade) {
          setActiveQuest({...activeQuest});
          
          if (activeQuest.progress.completed >= activeQuest.progress.total) {
            await CharacterService.awardXP(userId, activeQuest.xpReward, 'arts');
            
            toast({
              title: "Quest Complete! 🎉",
              description: `${activeQuest.title} completed! +${activeQuest.xpReward} Arts XP`
            });
            
            setActiveQuest(null);
          }
        }
      }
    } catch (error) {
      console.error('Failed to check quest progress:', error);
    }
  };

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = `${item.title} ${item.location} ${item.tags.join(" ")}`
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const totalItems = galleryItems.length;
  const totalLocations = useMemo(
    () => new Set(galleryItems.map((item) => item.location)).size,
    []
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navigation />
      <main className="flex-1 pt-24 pb-20">
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <header className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 bg-turquoise/10 text-turquoise px-4 py-2 rounded-full mb-5 animate-in fade-in slide-in-from-top-2 duration-700">
                <Camera className="w-5 h-5" />
                <span className="font-semibold uppercase tracking-wide">Digital Gallery</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 animate-in fade-in slide-in-from-bottom-2 duration-700">
                Art, Craft & Cultural Moments Captured
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                Immerse yourself in a curated collection that celebrates the timeless artistry of India. Filter by theme, discover hidden stories, and experience heritage through vivid visuals.
              </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-[1fr,300px] items-start">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={
                          category === selectedCategory ? "default" : "outline"
                        }
                        className="rounded-full"
                        onClick={() => setSelectedCategory(category)}
                      >
                        <Filter className="mr-2 h-4 w-4" />
                        {category}
                      </Button>
                    ))}
                  </div>
                  <div className="relative w-full lg:w-64">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search stories, locations, or tags"
                      className="pl-9 rounded-full"
                      aria-label="Search gallery"
                    />
                  </div>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-16 text-center">
                    <Sparkles className="mx-auto mb-4 h-10 w-10 text-turquoise" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      No matches yet
                    </h3>
                    <p className="text-slate-600 max-w-sm mx-auto">
                      Try adjusting the filters or search query. We’re adding more treasures very soon.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredItems.map((item) => (
                      <article
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="relative h-56 overflow-hidden"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                            {item.category}
                          </span>
                        </button>
                        <div className="flex flex-1 flex-col gap-4 p-6">
                          <div>
                            <h3 className="text-xl font-semibold text-slate-900">
                              {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                              {item.location}
                              {item.era ? ` · ${item.era}` : ""}
                            </p>
                          </div>
                          <p className="text-sm text-slate-600 line-clamp-3">
                            {item.description}
                          </p>
                          <div className="mt-auto flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="rounded-full">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="pt-2 space-y-2">
                            <Button
                              variant="ghost"
                              className="group-hover:text-turquoise px-0 w-full justify-start"
                              onClick={() => setActiveItem(item)}
                            >
                              View story
                              <Share2 className="ml-2 h-4 w-4" />
                            </Button>
                            
                            {/* Game Interaction Buttons */}
                            <div className="flex gap-2 pt-2 border-t border-slate-100">
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 rounded-full text-xs"
                                onClick={() => collectArtifact(item)}
                                disabled={collectedArtifacts.some(a => a.id === item.id)}
                              >
                                <Trophy className="w-3 h-3 mr-1" />
                                {collectedArtifacts.some(a => a.id === item.id) ? 'Collected' : 'Collect'}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 rounded-full text-xs"
                                onClick={() => discoverStoryScroll(item)}
                                disabled={discoveredItems.includes(item.id)}
                              >
                                <Bookmark className="w-3 h-3 mr-1" />
                                {discoveredItems.includes(item.id) ? 'Discovered' : 'Discover'}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              <aside className="space-y-6">
                {/* Game Dashboard */}
                <div className="rounded-2xl border border-turquoise/20 bg-turquoise/5 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <Trophy className="w-5 h-5 text-turquoise" />
                    <h2 className="text-lg font-semibold text-slate-900">
                      Cultural Explorer
                    </h2>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Explorer Level</span>
                      <span className="text-lg font-semibold text-turquoise">{userLevel}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Artifacts Collected</span>
                        <span className="font-medium">{collectedArtifacts.length}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Stories Discovered</span>
                        <span className="font-medium">{collectedScrolls.length}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Items Explored</span>
                        <span className="font-medium">{discoveredItems.length}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-turquoise/20">
                      <p className="text-xs text-slate-600 mb-3">Start a cultural quest:</p>
                      <div className="grid gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs"
                          onClick={() => startArtisanQuest('artist')}
                          disabled={userLevel < 2}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Artistic Journey
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs"
                          onClick={() => startArtisanQuest('craftsman')}
                          disabled={userLevel < 3}
                        >
                          <Gift className="w-3 h-3 mr-1" />
                          Craftsman Path
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs"
                          onClick={() => startArtisanQuest('cultural_explorer')}
                          disabled={userLevel < 5}
                        >
                          <Compass className="w-3 h-3 mr-1" />
                          Heritage Master
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">
                    Gallery Highlights
                  </h2>
                  <dl className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <dt className="text-sm text-slate-500">Curated Stories</dt>
                      <dd className="text-xl font-semibold text-slate-900">
                        {totalItems}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <dt className="text-sm text-slate-500">Unique Locations</dt>
                      <dd className="text-xl font-semibold text-slate-900">
                        {totalLocations}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <dt className="text-sm text-slate-500">Featured Disciplines</dt>
                      <dd className="text-xl font-semibold text-slate-900">
                        {categories.length - 1}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-turquoise/20 bg-turquoise/5 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Contribute to the Gallery
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    Are you an artist, photographer, or curator? Share your work with the Darohar community and be featured in upcoming drops.
                  </p>
                  <div className="flex flex-col gap-2">
                    <Button className="rounded-full" asChild>
                      <a href="mailto:hello@darohar.in?subject=Gallery%20Submission">
                        Submit your work
                      </a>
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      Join early access list
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Dialog
        open={Boolean(activeItem)}
        onOpenChange={(open) => {
          if (!open) setActiveItem(null);
        }}
      >
        <DialogContent className="max-w-4xl overflow-hidden">
          {activeItem && (
            <div className="grid gap-6 md:grid-cols-[3fr,2fr]">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4">
                <DialogHeader className="space-y-2">
                  <DialogTitle className="text-2xl font-semibold text-slate-900">
                    {activeItem.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-slate-500">
                    {activeItem.location}
                    {activeItem.era ? ` · ${activeItem.era}` : ""}
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm leading-relaxed text-slate-600">
                  {activeItem.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeItem.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="rounded-full">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quest Dialog */}
      <Dialog open={showQuestDialog} onOpenChange={setShowQuestDialog}>
        <DialogContent className="max-w-2xl">
          {activeQuest && (
            <div className="space-y-6">
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-6 h-6 text-turquoise" />
                  <DialogTitle className="text-2xl font-semibold">
                    {activeQuest.title}
                  </DialogTitle>
                </div>
                <DialogDescription className="text-base">
                  {activeQuest.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-turquoise/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-700">Difficulty:</span>
                    <Badge 
                      variant={activeQuest.difficulty === 'easy' ? 'default' : 
                               activeQuest.difficulty === 'medium' ? 'secondary' : 'destructive'}
                      className="capitalize"
                    >
                      {activeQuest.difficulty}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">XP Reward</div>
                    <div className="text-lg font-semibold text-turquoise">+{activeQuest.xpReward}</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Quest Objectives:</h4>
                  <div className="space-y-2">
                    {activeQuest.objectives.map((objective, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-6 h-6 rounded-full bg-turquoise/20 flex items-center justify-center mt-0.5">
                          <span className="text-xs font-semibold text-turquoise">{index + 1}</span>
                        </div>
                        <span className="text-sm text-slate-700">{objective}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setShowQuestDialog(false)}
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      setShowQuestDialog(false);
                      toast({
                        title: "Quest Active! 🎯",
                        description: "Start exploring the gallery to complete your objectives!"
                      });
                    }}
                    className="bg-turquoise hover:bg-turquoise/90"
                  >
                    Begin Quest
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
