import { 
  Collection, 
  HeritageStamp, 
  FestivalBadge, 
  Artifact, 
  Recipe, 
  StoryScroll 
} from '@/types/game';

export class CollectionService {
  private static userCollections = new Map<string, Collection>(); // Mock storage

  // Initialize empty collection for new user
  static initializeCollection(userId: string): Collection {
    const collection: Collection = {
      heritageStamps: [],
      festivalBadges: [],
      artifacts: [],
      recipes: [],
      storyScrolls: []
    };

    this.userCollections.set(userId, collection);
    return collection;
  }

  // Get user's collection
  static async getUserCollection(userId: string): Promise<Collection> {
    let collection = this.userCollections.get(userId);
    
    if (!collection) {
      collection = this.initializeCollection(userId);
    }
    
    return collection;
  }

  // Add heritage stamp to collection
  static async addHeritageStamp(userId: string, stamp: Omit<HeritageStamp, 'id' | 'collectedAt'>): Promise<boolean> {
    const collection = await this.getUserCollection(userId);
    
    // Check if already collected
    const exists = collection.heritageStamps.some(s => 
      s.siteName === stamp.siteName && s.state === stamp.state
    );
    
    if (exists) return false;

    const newStamp: HeritageStamp = {
      id: `stamp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...stamp,
      collectedAt: new Date()
    };

    collection.heritageStamps.push(newStamp);
    this.userCollections.set(userId, collection);
    
    console.log(`Heritage stamp collected: ${newStamp.siteName}`);
    return true;
  }

  // Add festival badge to collection
  static async addFestivalBadge(userId: string, badge: Omit<FestivalBadge, 'id' | 'earnedAt'>): Promise<boolean> {
    const collection = await this.getUserCollection(userId);
    
    // Check if already earned
    const exists = collection.festivalBadges.some(b => 
      b.festivalName === badge.festivalName && b.year === badge.year && b.region === badge.region
    );
    
    if (exists) return false;

    const newBadge: FestivalBadge = {
      id: `badge_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...badge,
      earnedAt: new Date()
    };

    collection.festivalBadges.push(newBadge);
    this.userCollections.set(userId, collection);
    
    console.log(`Festival badge earned: ${newBadge.festivalName} ${newBadge.year}`);
    return true;
  }

  // Add artifact to collection
  static async addArtifact(userId: string, artifact: Omit<Artifact, 'id' | 'discoveredAt'>): Promise<boolean> {
    const collection = await this.getUserCollection(userId);
    
    // Check if already discovered
    const exists = collection.artifacts.some(a => 
      a.name === artifact.name && a.origin === artifact.origin
    );
    
    if (exists) return false;

    const newArtifact: Artifact = {
      id: `artifact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...artifact,
      discoveredAt: new Date()
    };

    collection.artifacts.push(newArtifact);
    this.userCollections.set(userId, collection);
    
    console.log(`Artifact discovered: ${newArtifact.name}`);
    return true;
  }

  // Add recipe to collection
  static async addRecipe(userId: string, recipe: Omit<Recipe, 'id' | 'unlockedAt'>): Promise<boolean> {
    const collection = await this.getUserCollection(userId);
    
    // Check if already unlocked
    const exists = collection.recipes.some(r => 
      r.dishName === recipe.dishName && r.region === recipe.region
    );
    
    if (exists) return false;

    const newRecipe: Recipe = {
      id: `recipe_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...recipe,
      unlockedAt: new Date()
    };

    collection.recipes.push(newRecipe);
    this.userCollections.set(userId, collection);
    
    console.log(`Recipe unlocked: ${newRecipe.dishName}`);
    return true;
  }

  // Add story scroll to collection
  static async addStoryScroll(userId: string, scroll: Omit<StoryScroll, 'id' | 'unlockedAt'>): Promise<boolean> {
    const collection = await this.getUserCollection(userId);
    
    // Check if already unlocked
    const exists = collection.storyScrolls.some(s => 
      s.title === scroll.title && s.region === scroll.region
    );
    
    if (exists) return false;

    const newScroll: StoryScroll = {
      id: `scroll_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...scroll,
      unlockedAt: new Date()
    };

    collection.storyScrolls.push(newScroll);
    this.userCollections.set(userId, collection);
    
    console.log(`Story scroll unlocked: ${newScroll.title}`);
    return true;
  }

  // Get collection statistics
  static async getCollectionStats(userId: string): Promise<{
    totalStamps: number;
    totalBadges: number;
    totalArtifacts: number;
    totalRecipes: number;
    totalScrolls: number;
    completionPercentage: number;
    rareItems: number;
    epicItems: number;
    legendaryItems: number;
  }> {
    const collection = await this.getUserCollection(userId);
    
    const totalStamps = collection.heritageStamps.length;
    const totalBadges = collection.festivalBadges.length;
    const totalArtifacts = collection.artifacts.length;
    const totalRecipes = collection.recipes.length;
    const totalScrolls = collection.storyScrolls.length;
    
    // Calculate rarity counts
    const rareItems = [
      ...collection.heritageStamps.filter(s => s.rarity === 'rare'),
      ...collection.artifacts.filter(a => a.rarity === 'rare')
    ].length;
    
    const epicItems = [
      ...collection.heritageStamps.filter(s => s.rarity === 'epic'),
      ...collection.artifacts.filter(a => a.rarity === 'epic')
    ].length;
    
    const legendaryItems = [
      ...collection.heritageStamps.filter(s => s.rarity === 'legendary'),
      ...collection.artifacts.filter(a => a.rarity === 'legendary')
    ].length;

    // Rough estimate of total possible items
    const totalPossibleItems = 200; // This would come from database in real implementation
    const completionPercentage = Math.round(
      ((totalStamps + totalBadges + totalArtifacts + totalRecipes + totalScrolls) / totalPossibleItems) * 100
    );

    return {
      totalStamps,
      totalBadges,
      totalArtifacts,
      totalRecipes,
      totalScrolls,
      completionPercentage,
      rareItems,
      epicItems,
      legendaryItems
    };
  }

  // Get stamps by state
  static async getStampsByState(userId: string): Promise<Record<string, HeritageStamp[]>> {
    const collection = await this.getUserCollection(userId);
    const stampsByState: Record<string, HeritageStamp[]> = {};
    
    collection.heritageStamps.forEach(stamp => {
      if (!stampsByState[stamp.state]) {
        stampsByState[stamp.state] = [];
      }
      stampsByState[stamp.state].push(stamp);
    });
    
    return stampsByState;
  }

  // Get recent additions to collection
  static async getRecentCollections(userId: string, limit: number = 10): Promise<{
    type: 'stamp' | 'badge' | 'artifact' | 'recipe' | 'scroll';
    item: any;
    addedAt: Date;
  }[]> {
    const collection = await this.getUserCollection(userId);
    
    const recentItems = [
      ...collection.heritageStamps.map(item => ({ type: 'stamp' as const, item, addedAt: item.collectedAt })),
      ...collection.festivalBadges.map(item => ({ type: 'badge' as const, item, addedAt: item.earnedAt })),
      ...collection.artifacts.map(item => ({ type: 'artifact' as const, item, addedAt: item.discoveredAt })),
      ...collection.recipes.map(item => ({ type: 'recipe' as const, item, addedAt: item.unlockedAt })),
      ...collection.storyScrolls.map(item => ({ type: 'scroll' as const, item, addedAt: item.unlockedAt }))
    ];

    return recentItems
      .sort((a, b) => b.addedAt.getTime() - a.addedAt.getTime())
      .slice(0, limit);
  }

  // Search collection
  static async searchCollection(
    userId: string, 
    query: string, 
    type?: 'stamp' | 'badge' | 'artifact' | 'recipe' | 'scroll'
  ): Promise<any[]> {
    const collection = await this.getUserCollection(userId);
    const results: any[] = [];
    
    const searchTerm = query.toLowerCase();

    if (!type || type === 'stamp') {
      const stamps = collection.heritageStamps.filter(s => 
        s.siteName.toLowerCase().includes(searchTerm) ||
        s.state.toLowerCase().includes(searchTerm) ||
        s.description.toLowerCase().includes(searchTerm)
      );
      results.push(...stamps.map(item => ({ type: 'stamp', item })));
    }

    if (!type || type === 'badge') {
      const badges = collection.festivalBadges.filter(b => 
        b.festivalName.toLowerCase().includes(searchTerm) ||
        b.region.toLowerCase().includes(searchTerm)
      );
      results.push(...badges.map(item => ({ type: 'badge', item })));
    }

    if (!type || type === 'artifact') {
      const artifacts = collection.artifacts.filter(a => 
        a.name.toLowerCase().includes(searchTerm) ||
        a.origin.toLowerCase().includes(searchTerm) ||
        a.period.toLowerCase().includes(searchTerm) ||
        a.description.toLowerCase().includes(searchTerm)
      );
      results.push(...artifacts.map(item => ({ type: 'artifact', item })));
    }

    if (!type || type === 'recipe') {
      const recipes = collection.recipes.filter(r => 
        r.dishName.toLowerCase().includes(searchTerm) ||
        r.region.toLowerCase().includes(searchTerm) ||
        r.ingredients.some(ingredient => ingredient.toLowerCase().includes(searchTerm))
      );
      results.push(...recipes.map(item => ({ type: 'recipe', item })));
    }

    if (!type || type === 'scroll') {
      const scrolls = collection.storyScrolls.filter(s => 
        s.title.toLowerCase().includes(searchTerm) ||
        s.region.toLowerCase().includes(searchTerm) ||
        s.category.toLowerCase().includes(searchTerm) ||
        s.content.toLowerCase().includes(searchTerm)
      );
      results.push(...scrolls.map(item => ({ type: 'scroll', item })));
    }

    return results;
  }

  // Get collection achievements
  static async getCollectionAchievements(userId: string): Promise<{
    name: string;
    description: string;
    completed: boolean;
    progress: number;
    maxProgress: number;
  }[]> {
    const stats = await this.getCollectionStats(userId);
    const collection = await this.getUserCollection(userId);
    
    const achievements = [
      {
        name: "First Steps",
        description: "Collect your first heritage stamp",
        completed: stats.totalStamps >= 1,
        progress: Math.min(stats.totalStamps, 1),
        maxProgress: 1
      },
      {
        name: "Stamp Collector",
        description: "Collect 10 heritage stamps",
        completed: stats.totalStamps >= 10,
        progress: Math.min(stats.totalStamps, 10),
        maxProgress: 10
      },
      {
        name: "Heritage Explorer",
        description: "Collect stamps from 5 different states",
        completed: Object.keys(await this.getStampsByState(userId)).length >= 5,
        progress: Math.min(Object.keys(await this.getStampsByState(userId)).length, 5),
        maxProgress: 5
      },
      {
        name: "Festival Enthusiast",
        description: "Earn 5 festival badges",
        completed: stats.totalBadges >= 5,
        progress: Math.min(stats.totalBadges, 5),
        maxProgress: 5
      },
      {
        name: "Artifact Hunter",
        description: "Discover 10 ancient artifacts",
        completed: stats.totalArtifacts >= 10,
        progress: Math.min(stats.totalArtifacts, 10),
        maxProgress: 10
      },
      {
        name: "Master Chef",
        description: "Unlock 15 traditional recipes",
        completed: stats.totalRecipes >= 15,
        progress: Math.min(stats.totalRecipes, 15),
        maxProgress: 15
      },
      {
        name: "Story Keeper",
        description: "Collect 10 story scrolls",
        completed: stats.totalScrolls >= 10,
        progress: Math.min(stats.totalScrolls, 10),
        maxProgress: 10
      },
      {
        name: "Treasure Hunter",
        description: "Find 3 legendary items",
        completed: stats.legendaryItems >= 3,
        progress: Math.min(stats.legendaryItems, 3),
        maxProgress: 3
      }
    ];

    return achievements;
  }

  // Get heritage stamps
  static async getHeritageStamps(userId: string): Promise<HeritageStamp[]> {
    const collection = await this.getUserCollection(userId);
    return collection.heritageStamps;
  }

  // Get festival badges
  static async getFestivalBadges(userId: string): Promise<FestivalBadge[]> {
    const collection = await this.getUserCollection(userId);
    return collection.festivalBadges;
  }

  // Get artifacts
  static async getArtifacts(userId: string): Promise<Artifact[]> {
    const collection = await this.getUserCollection(userId);
    return collection.artifacts;
  }

  // Get recipes
  static async getRecipes(userId: string): Promise<Recipe[]> {
    const collection = await this.getUserCollection(userId);
    return collection.recipes;
  }

  // Get story scrolls
  static async getStoryScrolls(userId: string): Promise<StoryScroll[]> {
    const collection = await this.getUserCollection(userId);
    return collection.storyScrolls;
  }

  // Add sample items for testing
  static async addSampleCollections(userId: string): Promise<void> {
    // Add sample heritage stamps
    await this.addHeritageStamp(userId, {
      siteName: "Taj Mahal",
      siteType: "Monument",
      state: "Uttar Pradesh",
      image: "/assets/heritage/taj-mahal.jpg",
      description: "Symbol of eternal love, built by Shah Jahan",
      rarity: "legendary"
    });

    await this.addHeritageStamp(userId, {
      siteName: "Red Fort",
      siteType: "Fort",
      state: "Delhi",
      image: "/assets/heritage/red-fort.jpg",
      description: "Mughal fortified palace in Delhi",
      rarity: "epic"
    });

    // Add sample festival badge
    await this.addFestivalBadge(userId, {
      festivalName: "Diwali",
      year: 2024,
      region: "All India",
      badgeIcon: "🪔",
      requirements: "Participated in virtual Diwali celebration"
    });

    // Add sample artifact
    await this.addArtifact(userId, {
      name: "Harappan Seal",
      period: "Indus Valley Civilization",
      origin: "Harappa",
      description: "Ancient seal with undeciphered script",
      image: "/assets/artifacts/harappan-seal.jpg",
      rarity: "legendary"
    });

    // Add sample recipe
    await this.addRecipe(userId, {
      dishName: "Butter Chicken",
      region: "Punjab",
      ingredients: ["Chicken", "Butter", "Tomato", "Cream", "Spices"],
      instructions: ["Marinate chicken", "Cook in tomato gravy", "Add cream and butter"],
      difficulty: "medium",
      cookingTime: 45,
      culturalSignificance: "Popular Punjabi dish loved worldwide"
    });

    // Add sample story scroll
    await this.addStoryScroll(userId, {
      title: "The Legend of Birbal",
      content: "Once upon a time, in the court of Emperor Akbar...",
      region: "Uttar Pradesh",
      category: "historical_tale",
      characters: ["Birbal", "Akbar"],
      moralLesson: "Wit and wisdom triumph over brute force"
    });

    // Add more sample items
    await this.addHeritageStamp(userId, {
      siteName: "Gateway of India",
      siteType: "Monument",
      state: "Maharashtra",
      image: "/assets/heritage/gateway-india.jpg",
      description: "Iconic arch monument built during British Raj",
      rarity: "rare"
    });

    await this.addHeritageStamp(userId, {
      siteName: "Mysore Palace",
      siteType: "Palace",
      state: "Karnataka",
      image: "/assets/heritage/mysore-palace.jpg",
      description: "Historic palace and royal residence",
      rarity: "epic"
    });

    await this.addFestivalBadge(userId, {
      festivalName: "Holi",
      year: 2024,
      region: "North India",
      badgeIcon: "🎨",
      requirements: "Participated in color celebration"
    });

    await this.addFestivalBadge(userId, {
      festivalName: "Durga Puja",
      year: 2024,
      region: "West Bengal",
      badgeIcon: "🏮",
      requirements: "Visited pandals during festival"
    });

    await this.addRecipe(userId, {
      dishName: "Masala Dosa",
      region: "South India",
      ingredients: ["Rice", "Lentils", "Spices", "Potatoes", "Chutney"],
      instructions: ["Soak rice and lentils", "Grind to batter", "Ferment overnight", "Cook dosa", "Add filling"],
      difficulty: "medium",
      cookingTime: 60,
      culturalSignificance: "Traditional South Indian breakfast"
    });

    await this.addStoryScroll(userId, {
      title: "The Wisdom of Tenali Rama",
      content: "In the court of Krishnadevaraya, Tenali Rama was known for his wit and wisdom. One day, the king challenged all his courtiers to show him something that would make him happy when he was sad, and sad when he was happy...",
      region: "Andhra Pradesh",
      category: "historical_tale",
      characters: ["Tenali Rama", "Krishnadevaraya"],
      moralLesson: "Wisdom and humor can solve any problem"
    });

    console.log("Sample collections added for user:", userId);
  }
}