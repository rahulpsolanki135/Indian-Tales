// Core Game Mechanics Types

export interface Quest {
  id: string;
  type: 'discovery' | 'festival' | 'artisan' | 'state_explorer' | 'daily_mission';
  title: string;
  description: string;
  requirements?: string[];
  rewards: QuestReward[];
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number; // in minutes
  location?: string; // state/region
  isCompleted: boolean;
  progress: number; // 0-100
  unlockLevel: number;
  expiresAt?: Date; // for daily missions
}

export interface QuestReward {
  type: 'xp' | 'badge' | 'item' | 'currency' | 'avatar_item';
  value: number | string;
  name: string;
  description: string;
}

export interface CharacterProfile {
  id: string;
  userId: string;
  level: number;
  xp: number;
  title: CharacterTitle;
  avatarStyle: AvatarStyle;
  equippedItems: AvatarItem[];
  skillPoints: SkillPoints;
  totalPlayTime: number; // in hours
  joinDate: Date;
  lastActive: Date;
}

export type CharacterTitle = 
  | 'Cultural Curious' 
  | 'Heritage Seeker' 
  | 'Tradition Keeper' 
  | 'Cultural Scholar' 
  | 'Heritage Guardian' 
  | 'Heritage Master';

export interface AvatarStyle {
  region: string; // 'rajasthani', 'bengali', 'punjabi', etc.
  style: string;
  baseColor: string;
}

export interface AvatarItem {
  id: string;
  name: string;
  type: 'clothing' | 'accessory' | 'jewelry' | 'headwear';
  region: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockLevel: number;
  isEquipped: boolean;
}

export interface SkillPoints {
  architecture: number;
  arts: number;
  music: number;
  cuisine: number;
  languages: number;
}

export interface Collection {
  heritageStamps: HeritageStamp[];
  festivalBadges: FestivalBadge[];
  artifacts: Artifact[];
  recipes: Recipe[];
  storyScrolls: StoryScroll[];
}

export interface HeritageStamp {
  id: string;
  siteName: string;
  siteType: string;
  state: string;
  image: string;
  collectedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
}

export interface FestivalBadge {
  id: string;
  festivalName: string;
  year: number;
  region: string;
  badgeIcon: string;
  earnedAt: Date;
  requirements: string;
}

export interface Artifact {
  id: string;
  name: string;
  period: string;
  origin: string;
  description: string;
  model3D?: string; // URL to 3D model
  image: string;
  discoveredAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Recipe {
  id: string;
  dishName: string;
  region: string;
  ingredients: string[];
  instructions: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  cookingTime: number;
  culturalSignificance: string;
  unlockedAt: Date;
}

export interface StoryScroll {
  id: string;
  title: string;
  content: string;
  region: string;
  category: 'folklore' | 'legend' | 'historical_tale' | 'mythology';
  characters: string[];
  moralLesson?: string;
  unlockedAt: Date;
}

export interface Guild {
  id: string;
  name: string;
  state: string;
  description: string;
  memberCount: number;
  level: number;
  totalXP: number;
  createdAt: Date;
  badge: string;
  achievements: GuildAchievement[];
}

export interface GuildMember {
  userId: string;
  guildId: string;
  role: 'member' | 'officer' | 'leader';
  joinedAt: Date;
  contributionXP: number;
}

export interface GuildAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  requirements: string;
}

export interface Leaderboard {
  period: 'daily' | 'weekly' | 'monthly' | 'all_time';
  category: 'xp' | 'quests_completed' | 'collections' | 'heritage_duels';
  entries: LeaderboardEntry[];
  lastUpdated: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatar: AvatarStyle;
  score: number;
  change: number; // position change from last period
}

export interface HeritageDuel {
  id: string;
  player1Id: string;
  player2Id: string;
  category: string; // 'architecture', 'festivals', 'general', etc.
  questions: DuelQuestion[];
  status: 'waiting' | 'in_progress' | 'completed';
  winner?: string;
  player1Answers: number[];
  player2Answers: number[];
  startedAt: Date;
  completedAt?: Date;
}

export interface DuelQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  explanation: string;
}

export interface CoopExpedition {
  id: string;
  name: string;
  description: string;
  monument: string;
  maxPlayers: number;
  currentPlayers: string[]; // user IDs
  status: 'recruiting' | 'in_progress' | 'completed';
  progress: number; // 0-100
  rewards: QuestReward[];
  startedAt?: Date;
  completedAt?: Date;
}

export interface ARExperience {
  id: string;
  type: 'treasure_hunt' | 'monument_builder' | 'festival_simulator';
  name: string;
  description: string;
  location?: GeolocationCoordinates;
  requirements: string[];
  rewards: QuestReward[];
  isActive: boolean;
  difficultyLevel: number;
  
  // Common properties
  status?: 'active' | 'locked' | 'completed' | 'in_progress';
  region?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  
  // Treasure Hunt specific properties
  treasuresFound?: number;
  totalTreasures?: number;
  
  // Monument Builder specific properties
  monumentName?: string;
  historicalPeriod?: string;
  completedComponents?: number;
  totalComponents?: number;
  
  // Festival Simulator specific properties
  festivalName?: string;
  duration?: number;
  currentParticipants?: number;
  maxParticipants?: number;
  activities?: string[];
}

export interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
  lat: number; // alias for latitude
  lng: number; // alias for longitude
  radius: number; // in meters
}

export interface GameStats {
  totalPlayers: number;
  questsCompleted: number;
  artifactsDiscovered: number;
  heritageStampsCollected: number;
  duelsPlayed: number;
  expeditionsCompleted: number;
  arExperiencesUnlocked: number;
}

export interface UserGameProgress {
  characterProfile: CharacterProfile;
  completedQuests: string[];
  activeQuests: string[];
  collection: Collection;
  guildMembership?: GuildMember;
  stats: {
    questsCompleted: number;
    stampsCollected: number;
    badgesEarned: number;
    duelsWon: number;
    duelsLost: number;
    expeditionsCompleted: number;
    arExperiencesCompleted: number;
  };
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlockedAt: Date;
  progress?: number; // for progressive achievements
  maxProgress?: number;
}

// Event system for real-time updates
export interface GameEvent {
  id: string;
  type: 'quest_completed' | 'level_up' | 'item_unlocked' | 'duel_challenge' | 'guild_invitation';
  userId: string;
  data: any;
  timestamp: Date;
  isRead: boolean;
}