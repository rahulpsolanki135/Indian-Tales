import { Quest, QuestReward, UserGameProgress } from '@/types/game';

export class QuestService {
  private static userProgress = new Map<string, any>(); // Mock storage for development
  
  // Helper methods for mock data
  private static getUserLevel(userId: string): number {
    const progress = this.getUserProgress(userId);
    return progress.level || 1;
  }

  private static getCompletedQuests(userId: string): string[] {
    const progress = this.getUserProgress(userId);
    return progress.completedQuests || [];
  }

  private static getActiveQuestIds(userId: string): string[] {
    const progress = this.getUserProgress(userId);
    return progress.activeQuests || [];
  }

  private static getQuestProgress(userId: string, questId: string): number {
    const progress = this.getUserProgress(userId);
    return progress.questProgress?.[questId] || 0;
  }

  private static getUserProgress(userId: string): any {
    if (!this.userProgress.has(userId)) {
      this.userProgress.set(userId, {
        level: 1,
        xp: 0,
        activeQuests: [],
        completedQuests: [],
        questProgress: {},
        collections: {
          heritageStamps: [],
          festivalBadges: [],
          artifacts: [],
          recipes: [],
          storyScrolls: []
        }
      });
    }
    return this.userProgress.get(userId);
  }

  private static setUserProgress(userId: string, progress: any): void {
    this.userProgress.set(userId, progress);
  }

  // Get available quests for user based on level and completed quests
  static async getAvailableQuests(userId: string): Promise<Quest[]> {
    const userLevel = this.getUserLevel(userId);
    const completedQuests = this.getCompletedQuests(userId);
    
    return this.getMockQuests()
      .filter(quest => quest.unlockLevel <= userLevel)
      .filter(quest => !completedQuests.includes(quest.id));
  }

  // Get active quests for user
  static async getActiveQuests(userId: string): Promise<Quest[]> {
    const activeQuestIds = this.getActiveQuestIds(userId);
    return this.getMockQuests()
      .filter(quest => activeQuestIds.includes(quest.id))
      .map(quest => ({
        ...quest,
        progress: this.getQuestProgress(userId, quest.id)
      }));
  }

  // Start a quest
  static async startQuest(userId: string, questId: string): Promise<boolean> {
    try {
      const userProgress = this.getUserProgress(userId);
      if (!userProgress.activeQuests) userProgress.activeQuests = [];
      
      if (!userProgress.activeQuests.includes(questId)) {
        userProgress.activeQuests.push(questId);
        userProgress.questProgress = userProgress.questProgress || {};
        userProgress.questProgress[questId] = 0;
        
        this.setUserProgress(userId, userProgress);
        this.createGameEvent(userId, 'quest_started', { questId });
      }
      
      return true;
    } catch (error) {
      console.error('Error starting quest:', error);
      return false;
    }
  }

  // Update quest progress
  static async updateQuestProgress(
    userId: string, 
    questId: string, 
    progress: number
  ): Promise<boolean> {
    try {
      const userProgress = this.getUserProgress(userId);
      userProgress.questProgress = userProgress.questProgress || {};
      userProgress.questProgress[questId] = progress;
      
      if (progress >= 100) {
        await this.completeQuest(userId, questId);
      }
      
      this.setUserProgress(userId, userProgress);
      return true;
    } catch (error) {
      console.error('Error updating quest progress:', error);
      return false;
    }
  }

  // Complete a quest and award rewards
  static async completeQuest(userId: string, questId: string): Promise<boolean> {
    try {
      const quest = this.getMockQuests().find(q => q.id === questId);
      if (!quest) return false;
      
      const userProgress = this.getUserProgress(userId);
      
      // Remove from active quests
      userProgress.activeQuests = (userProgress.activeQuests || []).filter((id: string) => id !== questId);
      
      // Add to completed quests
      userProgress.completedQuests = userProgress.completedQuests || [];
      if (!userProgress.completedQuests.includes(questId)) {
        userProgress.completedQuests.push(questId);
      }
      
      // Award rewards
      this.awardQuestRewards(userId, quest.rewards);
      
      this.setUserProgress(userId, userProgress);
      this.createGameEvent(userId, 'quest_completed', { 
        questId, 
        questTitle: quest.title,
        rewards: quest.rewards 
      });
      
      return true;
    } catch (error) {
      console.error('Error completing quest:', error);
      return false;
    }
  }

  // Award quest rewards
  private static async awardQuestRewards(userId: string, rewards: QuestReward[]): Promise<void> {
    for (const reward of rewards) {
      switch (reward.type) {
        case 'xp':
          await this.awardXP(userId, reward.value as number);
          break;
        case 'badge':
          await this.awardBadge(userId, reward.value as string);
          break;
        case 'item':
          await this.awardItem(userId, reward.value as string);
          break;
        case 'avatar_item':
          await this.awardAvatarItem(userId, reward.value as string);
          break;
      }
    }
  }

  // Award XP and handle level up
  private static async awardXP(userId: string, xpAmount: number): Promise<void> {
    const userProgress = this.getUserProgress(userId);
    const currentXP = userProgress.xp || 0;
    const currentLevel = userProgress.level || 1;
    
    const newXP = currentXP + xpAmount;
    const newLevel = this.calculateLevel(newXP);
    const leveledUp = newLevel > currentLevel;

    userProgress.xp = newXP;
    userProgress.level = newLevel;
    userProgress.title = this.getLevelTitle(newLevel);
    
    this.setUserProgress(userId, userProgress);

    if (leveledUp) {
      await this.createGameEvent(userId, 'level_up', { 
        oldLevel: currentLevel, 
        newLevel,
        newTitle: this.getLevelTitle(newLevel)
      });
    }
  }

  // Calculate level from XP
  private static calculateLevel(xp: number): number {
    // XP required: Level 1: 0, Level 2: 100, Level 3: 250, Level 4: 450, etc.
    let level = 1;
    let requiredXP = 0;
    
    while (xp >= requiredXP) {
      level++;
      requiredXP += level * 50; // Increasing XP requirement
    }
    
    return Math.max(1, level - 1);
  }

  // Get title based on level
  private static getLevelTitle(level: number): string {
    if (level < 5) return 'Cultural Curious';
    if (level < 10) return 'Heritage Seeker';
    if (level < 20) return 'Tradition Keeper';
    if (level < 35) return 'Cultural Scholar';
    if (level < 50) return 'Heritage Guardian';
    return 'Heritage Master';
  }

  // Award badge
  private static async awardBadge(userId: string, badgeId: string): Promise<void> {
    const userProgress = this.getUserProgress(userId);
    userProgress.collections.festivalBadges = userProgress.collections.festivalBadges || [];
    
    if (!userProgress.collections.festivalBadges.find((b: any) => b.id === badgeId)) {
      userProgress.collections.festivalBadges.push({
        id: badgeId,
        earnedAt: new Date()
      });
    }
    
    this.setUserProgress(userId, userProgress);
  }

  // Award item
  private static async awardItem(userId: string, itemId: string): Promise<void> {
    const userProgress = this.getUserProgress(userId);
    
    // Determine item type and add to appropriate collection
    if (itemId.includes('stamp')) {
      userProgress.collections.heritageStamps = userProgress.collections.heritageStamps || [];
      userProgress.collections.heritageStamps.push({
        id: itemId,
        collectedAt: new Date()
      });
    } else if (itemId.includes('artifact')) {
      userProgress.collections.artifacts = userProgress.collections.artifacts || [];
      userProgress.collections.artifacts.push({
        id: itemId,
        discoveredAt: new Date()
      });
    } else if (itemId.includes('recipe')) {
      userProgress.collections.recipes = userProgress.collections.recipes || [];
      userProgress.collections.recipes.push({
        id: itemId,
        unlockedAt: new Date()
      });
    }
    
    this.setUserProgress(userId, userProgress);
  }

  // Award avatar item
  private static async awardAvatarItem(userId: string, itemId: string): Promise<void> {
    const userProgress = this.getUserProgress(userId);
    userProgress.avatarItems = userProgress.avatarItems || [];
    
    if (!userProgress.avatarItems.find((item: any) => item.id === itemId)) {
      userProgress.avatarItems.push({
        id: itemId,
        isEquipped: false,
        unlockedAt: new Date()
      });
    }
    
    this.setUserProgress(userId, userProgress);
  }

  // Create game event
  private static async createGameEvent(
    userId: string, 
    type: string, 
    data: any
  ): Promise<void> {
    const userProgress = this.getUserProgress(userId);
    userProgress.gameEvents = userProgress.gameEvents || [];
    
    userProgress.gameEvents.push({
      id: `event_${Date.now()}`,
      type,
      userId,
      data,
      timestamp: new Date(),
      isRead: false
    });
    
    this.setUserProgress(userId, userProgress);
    console.log(`Game Event: ${type}`, data);
  }

  // Transform database quest to Quest type
  private static transformQuestData(questData: any): Quest {
    return {
      id: questData.id,
      type: questData.type,
      title: questData.title,
      description: questData.description,
      requirements: questData.requirements || [],
      rewards: questData.rewards || [],
      difficulty: questData.difficulty,
      estimatedTime: questData.estimated_time,
      location: questData.location,
      isCompleted: false,
      progress: 0,
      unlockLevel: questData.unlock_level,
      expiresAt: questData.expires_at ? new Date(questData.expires_at) : undefined
    };
  }

  // Generate daily missions - for now just logs them
  static async generateDailyMissions(): Promise<void> {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dailyMissions = [
      {
        id: `daily_trivia_${today.getDate()}`,
        title: "Cultural Trivia Challenge",
        description: "Answer 5 cultural trivia questions correctly",
        type: "daily_mission" as const,
        difficulty: "easy" as const,
        estimatedTime: 5,
        rewards: [
          { type: "xp" as const, value: 50, name: "Experience Points", description: "50 XP" }
        ],
        expiresAt: tomorrow,
        unlockLevel: 1,
        isCompleted: false,
        progress: 0
      },
      {
        id: `daily_explorer_${today.getDate()}`,
        title: "Heritage Site Explorer",
        description: "Visit 3 different heritage sites virtually",
        type: "daily_mission" as const, 
        difficulty: "medium" as const,
        estimatedTime: 15,
        rewards: [
          { type: "xp" as const, value: 100, name: "Experience Points", description: "100 XP" },
          { type: "badge" as const, value: "daily_explorer", name: "Daily Explorer", description: "Daily exploration badge" }
        ],
        expiresAt: tomorrow,
        unlockLevel: 1,
        isCompleted: false,
        progress: 0
      },
      {
        id: `daily_festival_${today.getDate()}`,
        title: "Festival Learning",
        description: "Learn about a regional festival",
        type: "daily_mission" as const,
        difficulty: "easy" as const, 
        estimatedTime: 10,
        rewards: [
          { type: "xp" as const, value: 75, name: "Experience Points", description: "75 XP" }
        ],
        expiresAt: tomorrow,
        unlockLevel: 1,
        isCompleted: false,
        progress: 0
      }
    ];

    console.log('Generated daily missions:', dailyMissions);
  }

  // Get mock quests data
  private static getMockQuests(): Quest[] {
    return [
      // Discovery Quests
      {
        id: "quest_taj_mahal",
        title: "Taj Mahal Mystery",
        description: "Explore the architectural marvel of Taj Mahal and uncover its hidden stories",
        type: "discovery",
        location: "Uttar Pradesh",
        difficulty: "medium",
        estimatedTime: 30,
        unlockLevel: 1,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 200, name: "Architecture XP", description: "200 XP in Architecture" },
          { type: "item", value: "taj_mahal_stamp", name: "Taj Mahal Heritage Stamp", description: "Rare heritage stamp" }
        ]
      },
      {
        id: "quest_hampi_ruins",
        title: "Hampi Ruins Explorer",
        description: "Journey through the ancient ruins of Hampi and discover the Vijayanagara Empire",
        type: "discovery",
        location: "Karnataka", 
        difficulty: "hard",
        estimatedTime: 45,
        unlockLevel: 3,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 300, name: "History XP", description: "300 XP in History" },
          { type: "item", value: "vijayanagara_artifact", name: "Vijayanagara Artifact", description: "Ancient empire relic" }
        ]
      },
      // Festival Quests
      {
        id: "quest_diwali",
        title: "Diwali Celebration",
        description: "Participate in the Festival of Lights and learn about its traditions",
        type: "festival",
        location: "All India",
        difficulty: "easy",
        estimatedTime: 20,
        unlockLevel: 1,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 150, name: "Culture XP", description: "150 XP in Culture" },
          { type: "badge", value: "diwali_2024", name: "Diwali Celebrant", description: "Festival participation badge" }
        ]
      },
      {
        id: "quest_kumbh_mela",
        title: "Kumbh Mela Experience",
        description: "Experience the world's largest religious gathering virtually",
        type: "festival",
        location: "Various",
        difficulty: "hard", 
        estimatedTime: 60,
        unlockLevel: 5,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 400, name: "Spirituality XP", description: "400 XP in Spirituality" },
          { type: "item", value: "kumbh_sacred_water", name: "Sacred Water Relic", description: "Blessed waters memento" }
        ]
      },
      // Artisan Quests
      {
        id: "quest_rajasthani_pottery",
        title: "Rajasthani Pottery Master",
        description: "Learn traditional pottery techniques from Rajasthani artisans",
        type: "artisan",
        location: "Rajasthan",
        difficulty: "medium",
        estimatedTime: 40,
        unlockLevel: 2,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 250, name: "Arts XP", description: "250 XP in Arts" },
          { type: "item", value: "pottery_skill", name: "Pottery Mastery", description: "Traditional craft skill" }
        ]
      },
      {
        id: "quest_bengali_weaving",
        title: "Bengali Weaving Tradition",
        description: "Master the art of traditional Bengali textile weaving",
        type: "artisan",
        location: "West Bengal",
        difficulty: "hard",
        estimatedTime: 50,
        unlockLevel: 4,
        isCompleted: false,
        progress: 0,
        rewards: [
          { type: "xp", value: 350, name: "Crafts XP", description: "350 XP in Crafts" },
          { type: "avatar_item", value: "bengali_saree", name: "Traditional Bengali Saree", description: "Handwoven saree for avatar" }
        ]
      },
      // State Explorer Quests
      {
        id: "quest_kerala_explorer",
        title: "Kerala Backwaters Journey",
        description: "Complete the Kerala exploration challenge and discover God's Own Country",
        type: "state_explorer",
        location: "Kerala",
        difficulty: "medium",
        estimatedTime: 90,
        unlockLevel: 3,
        isCompleted: false,
        progress: 0,
        requirements: ["Visit 5 Kerala heritage sites", "Learn about Malayalam culture", "Try virtual Kathakali dance"],
        rewards: [
          { type: "xp", value: 500, name: "State Explorer XP", description: "500 XP for state completion" },
          { type: "badge", value: "kerala_master", name: "Kerala Master", description: "Complete state exploration badge" },
          { type: "avatar_item", value: "kerala_mundu", name: "Traditional Kerala Mundu", description: "Regional attire unlock" }
        ]
      },
      {
        id: "quest_rajasthan_royal",
        title: "Rajasthan Royal Heritage",
        description: "Explore the royal heritage of Rajasthan and its magnificent palaces",
        type: "state_explorer",
        location: "Rajasthan",
        difficulty: "hard",
        estimatedTime: 120,
        unlockLevel: 5,
        isCompleted: false,
        progress: 0,
        requirements: ["Visit 8 Rajasthani forts", "Learn about Rajput history", "Master desert survival lore"],
        rewards: [
          { type: "xp", value: 750, name: "Royal Heritage XP", description: "750 XP for royal mastery" },
          { type: "badge", value: "rajput_warrior", name: "Rajput Warrior", description: "Elite warrior badge" },
          { type: "avatar_item", value: "rajasthani_turban", name: "Royal Rajasthani Turban", description: "Majestic headwear" }
        ]
      }
    ];
  }
}