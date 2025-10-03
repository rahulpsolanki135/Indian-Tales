import { CharacterProfile, AvatarStyle, AvatarItem, SkillPoints, CharacterTitle } from '@/types/game';

export class CharacterService {
  private static userProfiles = new Map<string, CharacterProfile>(); // Mock storage

  // Initialize character profile for new user
  static async initializeCharacter(userId: string): Promise<CharacterProfile> {
    const profile: CharacterProfile = {
      id: `profile_${userId}`,
      userId,
      level: 1,
      xp: 0,
      title: 'Cultural Curious',
      avatarStyle: {
        region: 'general',
        style: 'default',
        baseColor: '#4A90E2'
      },
      equippedItems: [],
      skillPoints: {
        architecture: 0,
        arts: 0,
        music: 0,
        cuisine: 0,
        languages: 0
      },
      totalPlayTime: 0,
      joinDate: new Date(),
      lastActive: new Date()
    };

    this.userProfiles.set(userId, profile);
    return profile;
  }

  // Get character profile
  static async getCharacterProfile(userId: string): Promise<CharacterProfile | null> {
    let profile = this.userProfiles.get(userId);
    
    if (!profile) {
      profile = await this.initializeCharacter(userId);
    }
    
    // Update last active
    profile.lastActive = new Date();
    this.userProfiles.set(userId, profile);
    
    return profile;
  }

  // Update character profile
  static async updateCharacterProfile(userId: string, updates: Partial<CharacterProfile>): Promise<boolean> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return false;

    Object.assign(profile, updates);
    this.userProfiles.set(userId, profile);
    return true;
  }

  // Award XP and handle level up
  static async awardXP(userId: string, xpAmount: number, skillType?: keyof SkillPoints): Promise<{
    leveledUp: boolean;
    newLevel: number;
    newTitle: CharacterTitle;
  }> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) throw new Error('Character profile not found');

    const oldLevel = profile.level;
    profile.xp += xpAmount;
    profile.level = this.calculateLevel(profile.xp);
    
    // Award skill points if specified
    if (skillType) {
      profile.skillPoints[skillType] += Math.floor(xpAmount / 50); // 1 skill point per 50 XP
    }

    const newTitle = this.getLevelTitle(profile.level);
    profile.title = newTitle;

    this.userProfiles.set(userId, profile);

    return {
      leveledUp: profile.level > oldLevel,
      newLevel: profile.level,
      newTitle
    };
  }

  // Calculate level from XP
  private static calculateLevel(xp: number): number {
    // XP curve: Level 1: 0, Level 2: 100, Level 3: 250, Level 4: 450, etc.
    let level = 1;
    let requiredXP = 0;
    
    while (xp >= requiredXP) {
      level++;
      requiredXP += level * 75; // Increasing XP requirement
    }
    
    return Math.max(1, level - 1);
  }

  // Get XP required for next level
  static getXPForNextLevel(currentLevel: number): number {
    let requiredXP = 0;
    for (let i = 1; i <= currentLevel + 1; i++) {
      requiredXP += i * 75;
    }
    return requiredXP;
  }

  // Get title based on level
  private static getLevelTitle(level: number): CharacterTitle {
    if (level < 5) return 'Cultural Curious';
    if (level < 10) return 'Heritage Seeker';
    if (level < 20) return 'Tradition Keeper';
    if (level < 35) return 'Cultural Scholar';
    if (level < 50) return 'Heritage Guardian';
    return 'Heritage Master';
  }

  // Get available avatar styles
  static getAvailableAvatarStyles(level: number): AvatarStyle[] {
    const styles: AvatarStyle[] = [
      { region: 'general', style: 'default', baseColor: '#4A90E2' }
    ];

    if (level >= 5) {
      styles.push(
        { region: 'rajasthani', style: 'traditional', baseColor: '#FF6B35' },
        { region: 'bengali', style: 'traditional', baseColor: '#8B5CF6' }
      );
    }

    if (level >= 10) {
      styles.push(
        { region: 'punjabi', style: 'traditional', baseColor: '#F59E0B' },
        { region: 'tamil', style: 'traditional', baseColor: '#EF4444' }
      );
    }

    if (level >= 15) {
      styles.push(
        { region: 'gujarati', style: 'traditional', baseColor: '#10B981' },
        { region: 'kashmiri', style: 'traditional', baseColor: '#6366F1' }
      );
    }

    if (level >= 25) {
      styles.push(
        { region: 'kerala', style: 'traditional', baseColor: '#14B8A6' },
        { region: 'marathi', style: 'traditional', baseColor: '#F97316' }
      );
    }

    return styles;
  }

  // Change avatar style
  static async changeAvatarStyle(userId: string, newStyle: AvatarStyle): Promise<boolean> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return false;

    const availableStyles = this.getAvailableAvatarStyles(profile.level);
    const isStyleAvailable = availableStyles.some(style => 
      style.region === newStyle.region && style.style === newStyle.style
    );

    if (!isStyleAvailable) return false;

    profile.avatarStyle = newStyle;
    this.userProfiles.set(userId, profile);
    return true;
  }

  // Get available avatar items for user level
  static getAvailableAvatarItems(level: number): AvatarItem[] {
    const items: AvatarItem[] = [];

    // Basic items (level 1+)
    items.push(
      {
        id: 'item_basic_kurta',
        name: 'Basic Kurta',
        type: 'clothing',
        region: 'general',
        rarity: 'common',
        unlockLevel: 1,
        isEquipped: false
      },
      {
        id: 'item_basic_dupatta',
        name: 'Simple Dupatta',
        type: 'accessory',
        region: 'general',
        rarity: 'common',
        unlockLevel: 1,
        isEquipped: false
      }
    );

    // Regional items unlock at higher levels
    if (level >= 5) {
      items.push(
        {
          id: 'item_rajasthani_pagri',
          name: 'Rajasthani Pagri',
          type: 'headwear',
          region: 'rajasthani',
          rarity: 'rare',
          unlockLevel: 5,
          isEquipped: false
        },
        {
          id: 'item_bengali_dhoti',
          name: 'Bengali Dhoti',
          type: 'clothing',
          region: 'bengali',
          rarity: 'rare',
          unlockLevel: 5,
          isEquipped: false
        }
      );
    }

    if (level >= 10) {
      items.push(
        {
          id: 'item_punjabi_turban',
          name: 'Punjabi Turban',
          type: 'headwear',
          region: 'punjabi',
          rarity: 'epic',
          unlockLevel: 10,
          isEquipped: false
        },
        {
          id: 'item_tamil_saree',
          name: 'Tamil Silk Saree',
          type: 'clothing',
          region: 'tamil',
          rarity: 'epic',
          unlockLevel: 10,
          isEquipped: false
        }
      );
    }

    if (level >= 20) {
      items.push(
        {
          id: 'item_heritage_master_crown',
          name: 'Heritage Master Crown',
          type: 'headwear',
          region: 'general',
          rarity: 'legendary',
          unlockLevel: 20,
          isEquipped: false
        }
      );
    }

    return items;
  }

  // Equip avatar item
  static async equipAvatarItem(userId: string, itemId: string): Promise<boolean> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return false;

    const availableItems = this.getAvailableAvatarItems(profile.level);
    const item = availableItems.find(i => i.id === itemId);
    
    if (!item) return false;

    // Unequip any item of the same type
    profile.equippedItems = profile.equippedItems.filter(equippedItem => 
      equippedItem.type !== item.type
    );

    // Equip the new item
    const equippedItem = { ...item, isEquipped: true };
    profile.equippedItems.push(equippedItem);

    this.userProfiles.set(userId, profile);
    return true;
  }

  // Unequip avatar item
  static async unequipAvatarItem(userId: string, itemId: string): Promise<boolean> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return false;

    profile.equippedItems = profile.equippedItems.filter(item => item.id !== itemId);
    this.userProfiles.set(userId, profile);
    return true;
  }

  // Allocate skill points
  static async allocateSkillPoints(
    userId: string, 
    skillType: keyof SkillPoints, 
    points: number
  ): Promise<boolean> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return false;

    // Check if user has enough unallocated skill points
    const totalAllocated = Object.values(profile.skillPoints).reduce((sum, val) => sum + val, 0);
    const maxSkillPoints = Math.floor(profile.xp / 50);
    const availablePoints = maxSkillPoints - totalAllocated;

    if (points > availablePoints) return false;

    profile.skillPoints[skillType] += points;
    this.userProfiles.set(userId, profile);
    return true;
  }

  // Get skill tree information
  static getSkillTreeInfo(): Record<keyof SkillPoints, { description: string; benefits: string[] }> {
    return {
      architecture: {
        description: "Master the art of Indian architecture and monument design",
        benefits: [
          "Unlock rare architectural heritage stamps",
          "Bonus XP from discovery quests",
          "Access to monument builder AR experiences"
        ]
      },
      arts: {
        description: "Learn traditional Indian arts, crafts, and visual expressions",
        benefits: [
          "Unlock artisan quest rewards",
          "Collect rare traditional art pieces",
          "Enhanced avatar customization options"
        ]
      },
      music: {
        description: "Explore the rich musical traditions of India",
        benefits: [
          "Unlock festival musical experiences",
          "Collect rare musical instruments",
          "Access to classical music AR experiences"
        ]
      },
      cuisine: {
        description: "Discover the diverse culinary heritage of Indian regions",
        benefits: [
          "Unlock traditional recipe collections",
          "Bonus rewards from food-related quests",
          "Access to cooking simulation experiences"
        ]
      },
      languages: {
        description: "Learn about India's linguistic diversity and literature",
        benefits: [
          "Unlock story scrolls in regional languages",
          "Enhanced quest dialogue options",
          "Access to poetry and literature collections"
        ]
      }
    };
  }

  // Update play time
  static async updatePlayTime(userId: string, minutes: number): Promise<void> {
    const profile = await this.getCharacterProfile(userId);
    if (profile) {
      profile.totalPlayTime += minutes;
      this.userProfiles.set(userId, profile);
    }
  }

  // Get character statistics
  static async getCharacterStats(userId: string): Promise<{
    level: number;
    xp: number;
    xpToNextLevel: number;
    title: CharacterTitle;
    totalSkillPoints: number;
    allocatedSkillPoints: number;
    totalPlayTime: number;
    joinedDaysAgo: number;
  } | null> {
    const profile = await this.getCharacterProfile(userId);
    if (!profile) return null;

    const totalSkillPoints = Math.floor(profile.xp / 50);
    const allocatedSkillPoints = Object.values(profile.skillPoints).reduce((sum, val) => sum + val, 0);
    const xpToNextLevel = this.getXPForNextLevel(profile.level) - profile.xp;
    const joinedDaysAgo = Math.floor((Date.now() - profile.joinDate.getTime()) / (1000 * 60 * 60 * 24));

    return {
      level: profile.level,
      xp: profile.xp,
      xpToNextLevel,
      title: profile.title,
      totalSkillPoints,
      allocatedSkillPoints,
      totalPlayTime: profile.totalPlayTime,
      joinedDaysAgo
    };
  }

  // Reset character (for testing)
  static async resetCharacter(userId: string): Promise<void> {
    this.userProfiles.delete(userId);
  }
}