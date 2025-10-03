import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Calendar,
  Stamp,
  Trophy,
  Scroll,
  ChefHat,
  Image as ImageIcon,
  Eye,
  Book,
  Sparkles
} from 'lucide-react';
import { CollectionService } from '@/services/api';
import { 
  HeritageStamp, 
  FestivalBadge, 
  Artifact, 
  Recipe, 
  StoryScroll
} from '@/types/game';

interface CollectionGalleryProps {
  userId: string;
}

interface CollectionStats {
  totalItems: number;
  rareItems: number;
  completionRate: number;
  favoriteCategory: string;
  totalStamps: number;
  totalBadges: number;
  totalArtifacts: number;
  totalRecipes: number;
  totalScrolls: number;
}

type CollectionItem = Artifact | Recipe | StoryScroll | HeritageStamp;

const CollectionGallery: React.FC<CollectionGalleryProps> = ({ userId }) => {
  const [collections, setCollections] = useState({
    heritageStamps: [] as HeritageStamp[],
    festivalBadges: [] as FestivalBadge[],
    artifacts: [] as Artifact[],
    recipes: [] as Recipe[],
    storyScrolls: [] as StoryScroll[]
  });
  const [stats, setStats] = useState<CollectionStats | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  const loadCollections = useCallback(async () => {
    try {
      setLoading(true);
      
      const [
        heritageStamps,
        festivalBadges,
        artifacts,
        recipes,
        storyScrolls,
        collectionStats
      ] = await Promise.all([
        CollectionService.getHeritageStamps(userId),
        CollectionService.getFestivalBadges(userId),
        CollectionService.getArtifacts(userId),
        CollectionService.getRecipes(userId),
        CollectionService.getStoryScrolls(userId),
        CollectionService.getCollectionStats(userId)
      ]);

      setCollections({
        heritageStamps,
        festivalBadges,
        artifacts,
        recipes,
        storyScrolls
      });
      // Transform collectionStats to match our interface
      const transformedStats: CollectionStats = {
        totalItems: (collectionStats as any).totalStamps + (collectionStats as any).totalBadges + (collectionStats as any).totalArtifacts + (collectionStats as any).totalRecipes + (collectionStats as any).totalScrolls,
        rareItems: (collectionStats as any).rareItems,
        completionRate: (collectionStats as any).completionPercentage,
        favoriteCategory: 'heritage', // default
        totalStamps: (collectionStats as any).totalStamps,
        totalBadges: (collectionStats as any).totalBadges,
        totalArtifacts: (collectionStats as any).totalArtifacts,
        totalRecipes: (collectionStats as any).totalRecipes,
        totalScrolls: (collectionStats as any).totalScrolls
      };
      setStats(transformedStats);
    } catch (error) {
      console.error('Error loading collections:', error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  const filterItems = (items: CollectionItem[], type: string) => {
    return items.filter(item => {
      const itemName = (item as any).name || (item as any).title || '';
      const itemDescription = (item as any).description || '';
      const itemLocation = (item as any).location || (item as any).region || '';
      
      const matchesSearch = searchTerm === '' || 
        itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (itemDescription && itemDescription.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (itemLocation && itemLocation.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesRarity = selectedRarity === 'all' || (item as any).rarity === selectedRarity;
      
      return matchesSearch && matchesRarity;
    });
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'border-orange-500 bg-orange-50 text-orange-700';
      case 'epic': return 'border-purple-500 bg-purple-50 text-purple-700';
      case 'rare': return 'border-blue-500 bg-blue-50 text-blue-700';
      case 'common': return 'border-gray-500 bg-gray-50 text-gray-700';
      default: return 'border-gray-300 bg-gray-50 text-gray-600';
    }
  };

  const getCollectionIcon = (type: string) => {
    switch (type) {
      case 'stamps': return Stamp;
      case 'badges': return Trophy;
      case 'artifacts': return ImageIcon;
      case 'recipes': return ChefHat;
      case 'scrolls': return Scroll;
      default: return Star;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Collection Gallery</h1>
        <p className="text-gray-600">Your cultural treasures and discoveries</p>
      </div>

      {/* Collection Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardContent className="p-4 text-center">
              <Stamp className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <div className="text-2xl font-bold text-orange-700">{stats.totalStamps}</div>
              <div className="text-sm text-orange-600">Heritage Stamps</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4 text-center">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl font-bold text-purple-700">{stats.totalBadges}</div>
              <div className="text-sm text-purple-600">Festival Badges</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
            <CardContent className="p-4 text-center">
              <ImageIcon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold text-blue-700">{stats.totalArtifacts}</div>
              <div className="text-sm text-blue-600">Artifacts</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4 text-center">
              <ChefHat className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-green-700">{stats.totalRecipes}</div>
              <div className="text-sm text-green-600">Recipes</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-indigo-50 to-violet-50 border-indigo-200">
            <CardContent className="p-4 text-center">
              <Scroll className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
              <div className="text-2xl font-bold text-indigo-700">{stats.totalScrolls}</div>
              <div className="text-sm text-indigo-600">Story Scrolls</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search collections..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="px-4 py-2 border rounded-md"
              >
                <option value="all">All Rarities</option>
                <option value="common">Common</option>
                <option value="rare">Rare</option>
                <option value="epic">Epic</option>
                <option value="legendary">Legendary</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="stamps" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="stamps" className="flex items-center gap-2">
            <Stamp className="w-4 h-4" />
            Stamps
          </TabsTrigger>
          <TabsTrigger value="badges" className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Badges
          </TabsTrigger>
          <TabsTrigger value="artifacts" className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            Artifacts
          </TabsTrigger>
          <TabsTrigger value="recipes" className="flex items-center gap-2">
            <ChefHat className="w-4 h-4" />
            Recipes
          </TabsTrigger>
          <TabsTrigger value="scrolls" className="flex items-center gap-2">
            <Scroll className="w-4 h-4" />
            Scrolls
          </TabsTrigger>
        </TabsList>

        {/* Heritage Stamps */}
        <TabsContent value="stamps" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filterItems(collections.heritageStamps, 'stamps').map((item) => {
              const stamp = item as any; // Type assertion for heritage stamps
              return (
                <Dialog key={stamp.id}>
                  <DialogTrigger asChild>
                    <Card className={`cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(stamp.rarity)}`}>
                      <CardContent className="p-4">
                        <div className="aspect-square bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg mb-3 flex items-center justify-center">
                          <Stamp className="w-12 h-12 text-orange-600" />
                        </div>
                        <h3 className="font-semibold text-sm mb-1">{stamp.name}</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                          <MapPin className="w-3 h-3" />
                          {stamp.location}
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className={`text-xs ${getRarityColor(stamp.rarity)}`}>
                            {stamp.rarity}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {stamp.collectedAt ? new Date(stamp.collectedAt).toLocaleDateString() : 'Unknown'}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{stamp.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center">
                      <Stamp className="w-24 h-24 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">{stamp.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Location:</span> {stamp.location}
                        </div>
                        <div>
                          <span className="font-medium">Rarity:</span> {stamp.rarity}
                        </div>
                        <div>
                          <span className="font-medium">Historical Period:</span> {stamp.historicalPeriod}
                        </div>
                        <div>
                          <span className="font-medium">Collected:</span> {stamp.collectedAt ? new Date(stamp.collectedAt).toLocaleDateString() : 'Unknown'}
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
                </Dialog>
              );
            })}
          </div>
        </TabsContent>

        {/* Festival Badges */}
        <TabsContent value="badges" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filterItems(collections.festivalBadges, 'badges').map((badge) => (
              <Dialog key={badge.id}>
                <DialogTrigger asChild>
                  <Card className={`cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(badge.rarity)}`}>
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
                        <Trophy className="w-12 h-12 text-purple-600" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{badge.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                        <Calendar className="w-3 h-3" />
                        {badge.festivalName}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className={`text-xs ${getRarityColor(badge.rarity)}`}>
                          {badge.rarity}
                        </Badge>
                        <div className="text-xs text-gray-500">
                          {badge.year}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{badge.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                      <Trophy className="w-24 h-24 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">{badge.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Festival:</span> {badge.festivalName}
                        </div>
                        <div>
                          <span className="font-medium">Year:</span> {badge.year}
                        </div>
                        <div>
                          <span className="font-medium">Region:</span> {badge.region}
                        </div>
                        <div>
                          <span className="font-medium">Earned:</span> {new Date(badge.earnedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </TabsContent>

        {/* Artifacts */}
        <TabsContent value="artifacts" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filterItems(collections.artifacts, 'artifacts').map((artifact) => (
              <Dialog key={artifact.id}>
                <DialogTrigger asChild>
                  <Card className={`cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(artifact.rarity)}`}>
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg mb-3 flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{artifact.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                        <Sparkles className="w-3 h-3" />
                        {artifact.type}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className={`text-xs ${getRarityColor(artifact.rarity)}`}>
                          {artifact.rarity}
                        </Badge>
                        <div className="text-xs text-gray-500">
                          {artifact.period}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{artifact.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
                      <ImageIcon className="w-24 h-24 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-700 mb-4">{artifact.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <span className="font-medium">Type:</span> {artifact.type}
                        </div>
                        <div>
                          <span className="font-medium">Period:</span> {artifact.period}
                        </div>
                        <div>
                          <span className="font-medium">Material:</span> {artifact.materials.join(', ')}
                        </div>
                        <div>
                          <span className="font-medium">Origin:</span> {artifact.origin}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Historical Significance:</h4>
                        <p className="text-sm text-gray-600">{artifact.historicalSignificance}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </TabsContent>

        {/* Recipes */}
        <TabsContent value="recipes" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filterItems(collections.recipes, 'recipes').map((recipe) => (
              <Dialog key={recipe.id}>
                <DialogTrigger asChild>
                  <Card className={`cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(recipe.rarity)}`}>
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg mb-3 flex items-center justify-center">
                        <ChefHat className="w-12 h-12 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{recipe.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                        <MapPin className="w-3 h-3" />
                        {recipe.region}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className={`text-xs ${getRarityColor(recipe.rarity)}`}>
                          {recipe.rarity}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Star className="w-3 h-3" />
                          {recipe.difficulty}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>{recipe.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                      <ChefHat className="w-24 h-24 text-green-600" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-2">Ingredients:</h4>
                        <ul className="text-sm space-y-1">
                          {recipe.ingredients.map((ingredient, index) => (
                            <li key={index} className="flex justify-between">
                              <span>{ingredient.name}</span>
                              <span className="text-gray-500">{ingredient.quantity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Instructions:</h4>
                        <ol className="text-sm space-y-2 list-decimal list-inside">
                          {recipe.instructions.map((instruction, index) => (
                            <li key={index}>{instruction}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm pt-4 border-t">
                      <div>
                        <span className="font-medium">Region:</span> {recipe.region}
                      </div>
                      <div>
                        <span className="font-medium">Difficulty:</span> {recipe.difficulty}
                      </div>
                      <div>
                        <span className="font-medium">Prep Time:</span> {recipe.prepTime}
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </TabsContent>

        {/* Story Scrolls */}
        <TabsContent value="scrolls" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filterItems(collections.storyScrolls, 'scrolls').map((scroll) => (
              <Dialog key={scroll.id}>
                <DialogTrigger asChild>
                  <Card className={`cursor-pointer hover:shadow-lg transition-shadow border-2 ${getRarityColor(scroll.rarity)}`}>
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg mb-3 flex items-center justify-center">
                        <Scroll className="w-12 h-12 text-indigo-600" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{scroll.title}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                        <Book className="w-3 h-3" />
                        {scroll.category}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className={`text-xs ${getRarityColor(scroll.rarity)}`}>
                          {scroll.rarity}
                        </Badge>
                        <div className="text-xs text-gray-500">
                          {scroll.period}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{scroll.title}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg flex items-center justify-center">
                      <Scroll className="w-24 h-24 text-indigo-600" />
                    </div>
                    <div className="prose max-w-none">
                      <div className="grid grid-cols-3 gap-4 text-sm mb-4 pb-4 border-b">
                        <div>
                          <span className="font-medium">Category:</span> {scroll.category}
                        </div>
                        <div>
                          <span className="font-medium">Period:</span> {scroll.period}
                        </div>
                        <div>
                          <span className="font-medium">Region:</span> {scroll.region}
                        </div>
                      </div>
                      <div className="text-gray-700 leading-relaxed">
                        {scroll.content.split('\n').map((paragraph, index) => (
                          <p key={index} className="mb-4">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CollectionGallery;