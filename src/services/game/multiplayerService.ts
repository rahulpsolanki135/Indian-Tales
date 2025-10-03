import { 
  HeritageDuel, 
  DuelQuestion, 
  CoopExpedition, 
  Guild, 
  GuildMember, 
  Leaderboard, 
  LeaderboardEntry 
} from '@/types/game';

export class MultiplayerService {
  private static duels = new Map<string, HeritageDuel>();
  private static expeditions = new Map<string, CoopExpedition>();
  private static guilds = new Map<string, Guild>();
  private static guildMemberships = new Map<string, GuildMember>(); // userId -> membership
  private static leaderboards = new Map<string, Leaderboard>();

  // HERITAGE DUELS
  static async challengePlayer(
    challengerId: string, 
    opponentId: string, 
    category: string
  ): Promise<string | null> {
    try {
      const duelId = `duel_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const duel: HeritageDuel = {
        id: duelId,
        player1Id: challengerId,
        player2Id: opponentId,
        category,
        questions: this.generateDuelQuestions(category, 5),
        status: 'waiting',
        player1Answers: [],
        player2Answers: [],
        startedAt: new Date()
      };

      this.duels.set(duelId, duel);
      console.log(`Heritage duel created: ${challengerId} vs ${opponentId} in ${category}`);
      
      return duelId;
    } catch (error) {
      console.error('Error creating heritage duel:', error);
      return null;
    }
  }

  static async acceptDuel(duelId: string, userId: string): Promise<boolean> {
    const duel = this.duels.get(duelId);
    if (!duel || duel.player2Id !== userId || duel.status !== 'waiting') {
      return false;
    }

    duel.status = 'in_progress';
    this.duels.set(duelId, duel);
    
    console.log(`Duel accepted: ${duelId}`);
    return true;
  }

  static async submitDuelAnswers(
    duelId: string, 
    userId: string, 
    answers: number[]
  ): Promise<boolean> {
    const duel = this.duels.get(duelId);
    if (!duel || duel.status !== 'in_progress') {
      return false;
    }

    if (userId === duel.player1Id) {
      duel.player1Answers = answers;
    } else if (userId === duel.player2Id) {
      duel.player2Answers = answers;
    } else {
      return false;
    }

    // Check if both players have submitted answers
    if (duel.player1Answers.length > 0 && duel.player2Answers.length > 0) {
      await this.completeDuel(duelId);
    }

    this.duels.set(duelId, duel);
    return true;
  }

  private static async completeDuel(duelId: string): Promise<void> {
    const duel = this.duels.get(duelId);
    if (!duel) return;

    const player1Score = this.calculateDuelScore(duel.questions, duel.player1Answers);
    const player2Score = this.calculateDuelScore(duel.questions, duel.player2Answers);

    if (player1Score > player2Score) {
      duel.winner = duel.player1Id;
    } else if (player2Score > player1Score) {
      duel.winner = duel.player2Id;
    }
    // No winner assignment for ties

    duel.status = 'completed';
    duel.completedAt = new Date();
    
    this.duels.set(duelId, duel);
    console.log(`Duel completed: ${duelId}, Winner: ${duel.winner || 'Tie'}`);
  }

  private static calculateDuelScore(questions: DuelQuestion[], answers: number[]): number {
    let score = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        score += question.difficulty === 'hard' ? 3 : question.difficulty === 'medium' ? 2 : 1;
      }
    });
    return score;
  }

  private static generateDuelQuestions(category: string, count: number): DuelQuestion[] {
    // Mock question bank - in real implementation, this would come from database
    const questionBank: DuelQuestion[] = [
      {
        id: 'q1',
        question: 'Which Mughal emperor built the Taj Mahal?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Humayun'],
        correctAnswer: 1,
        difficulty: 'easy',
        category: 'architecture',
        explanation: 'Shah Jahan built the Taj Mahal as a mausoleum for his wife Mumtaz Mahal.'
      },
      {
        id: 'q2',
        question: 'Which dance form originated in Kerala?',
        options: ['Bharatanatyam', 'Kathak', 'Kathakali', 'Manipuri'],
        correctAnswer: 2,
        difficulty: 'medium',
        category: 'arts',
        explanation: 'Kathakali is a classical dance form that originated in Kerala.'
      },
      {
        id: 'q3',
        question: 'What is the main ingredient in Bengali fish curry?',
        options: ['Mustard oil', 'Coconut oil', 'Ghee', 'Sesame oil'],
        correctAnswer: 0,
        difficulty: 'hard',
        category: 'cuisine',
        explanation: 'Mustard oil is the traditional cooking medium for Bengali fish curry.'
      }
    ];

    // Filter by category and return random selection
    const categoryQuestions = questionBank.filter(q => q.category === category);
    return categoryQuestions.slice(0, Math.min(count, categoryQuestions.length));
  }

  static async getDuelHistory(userId: string): Promise<HeritageDuel[]> {
    return Array.from(this.duels.values()).filter(duel => 
      duel.player1Id === userId || duel.player2Id === userId
    );
  }

  // CO-OP EXPEDITIONS
  static async createExpedition(
    name: string, 
    description: string, 
    monument: string, 
    maxPlayers: number = 4
  ): Promise<string | null> {
    try {
      const expeditionId = `expedition_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const expedition: CoopExpedition = {
        id: expeditionId,
        name,
        description,
        monument,
        maxPlayers,
        currentPlayers: [],
        status: 'recruiting',
        progress: 0,
        rewards: [
          { type: 'xp', value: 500, name: 'Expedition XP', description: '500 XP for completion' },
          { type: 'badge', value: 'team_explorer', name: 'Team Explorer', description: 'Cooperation badge' }
        ]
      };

      this.expeditions.set(expeditionId, expedition);
      console.log(`Co-op expedition created: ${name}`);
      
      return expeditionId;
    } catch (error) {
      console.error('Error creating expedition:', error);
      return null;
    }
  }

  static async joinExpedition(expeditionId: string, userId: string): Promise<boolean> {
    const expedition = this.expeditions.get(expeditionId);
    if (!expedition || expedition.status !== 'recruiting') {
      return false;
    }

    if (expedition.currentPlayers.includes(userId)) {
      return false; // Already joined
    }

    if (expedition.currentPlayers.length >= expedition.maxPlayers) {
      return false; // Full
    }

    expedition.currentPlayers.push(userId);
    
    // Start expedition if full
    if (expedition.currentPlayers.length === expedition.maxPlayers) {
      expedition.status = 'in_progress';
      expedition.startedAt = new Date();
    }

    this.expeditions.set(expeditionId, expedition);
    console.log(`User ${userId} joined expedition ${expeditionId}`);
    
    return true;
  }

  static async updateExpeditionProgress(
    expeditionId: string, 
    userId: string, 
    contribution: number
  ): Promise<boolean> {
    const expedition = this.expeditions.get(expeditionId);
    if (!expedition || expedition.status !== 'in_progress' || !expedition.currentPlayers.includes(userId)) {
      return false;
    }

    expedition.progress = Math.min(100, expedition.progress + contribution);
    
    if (expedition.progress >= 100) {
      expedition.status = 'completed';
      expedition.completedAt = new Date();
      console.log(`Expedition completed: ${expeditionId}`);
    }

    this.expeditions.set(expeditionId, expedition);
    return true;
  }

  static async getAvailableExpeditions(): Promise<CoopExpedition[]> {
    return Array.from(this.expeditions.values()).filter(exp => exp.status === 'recruiting');
  }

  static async getUserExpeditions(userId: string): Promise<CoopExpedition[]> {
    return Array.from(this.expeditions.values()).filter(exp => 
      exp.currentPlayers.includes(userId)
    );
  }

  // GUILD SYSTEM
  static async createGuild(
    name: string, 
    state: string, 
    description: string, 
    founderId: string
  ): Promise<string | null> {
    try {
      // Check if user is already in a guild
      if (this.guildMemberships.has(founderId)) {
        return null;
      }

      const guildId = `guild_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const guild: Guild = {
        id: guildId,
        name,
        state,
        description,
        memberCount: 1,
        level: 1,
        totalXP: 0,
        createdAt: new Date(),
        badge: `/assets/guild-badges/${state.toLowerCase()}.png`,
        achievements: []
      };

      const membership: GuildMember = {
        userId: founderId,
        guildId,
        role: 'leader',
        joinedAt: new Date(),
        contributionXP: 0
      };

      this.guilds.set(guildId, guild);
      this.guildMemberships.set(founderId, membership);
      
      console.log(`Guild created: ${name} by ${founderId}`);
      return guildId;
    } catch (error) {
      console.error('Error creating guild:', error);
      return null;
    }
  }

  static async joinGuild(guildId: string, userId: string): Promise<boolean> {
    const guild = this.guilds.get(guildId);
    if (!guild || this.guildMemberships.has(userId)) {
      return false;
    }

    const membership: GuildMember = {
      userId,
      guildId,
      role: 'member',
      joinedAt: new Date(),
      contributionXP: 0
    };

    guild.memberCount++;
    this.guilds.set(guildId, guild);
    this.guildMemberships.set(userId, membership);
    
    console.log(`User ${userId} joined guild ${guildId}`);
    return true;
  }

  static async leaveGuild(userId: string): Promise<boolean> {
    const membership = this.guildMemberships.get(userId);
    if (!membership) return false;

    const guild = this.guilds.get(membership.guildId);
    if (guild) {
      guild.memberCount--;
      guild.totalXP -= membership.contributionXP;
      this.guilds.set(membership.guildId, guild);
    }

    this.guildMemberships.delete(userId);
    console.log(`User ${userId} left guild ${membership.guildId}`);
    return true;
  }

  static async contributeToGuild(userId: string, xpAmount: number): Promise<boolean> {
    const membership = this.guildMemberships.get(userId);
    if (!membership) return false;

    const guild = this.guilds.get(membership.guildId);
    if (!guild) return false;

    membership.contributionXP += xpAmount;
    guild.totalXP += xpAmount;
    guild.level = Math.floor(guild.totalXP / 1000) + 1; // Level up every 1000 XP

    this.guildMemberships.set(userId, membership);
    this.guilds.set(membership.guildId, guild);
    
    return true;
  }

  static async getGuildsByState(): Promise<Record<string, Guild[]>> {
    const guildsByState: Record<string, Guild[]> = {};
    
    Array.from(this.guilds.values()).forEach(guild => {
      if (!guildsByState[guild.state]) {
        guildsByState[guild.state] = [];
      }
      guildsByState[guild.state].push(guild);
    });
    
    return guildsByState;
  }

  static async getUserGuild(userId: string): Promise<{ guild: Guild; membership: GuildMember } | null> {
    const membership = this.guildMemberships.get(userId);
    if (!membership) return null;

    const guild = this.guilds.get(membership.guildId);
    if (!guild) return null;

    return { guild, membership };
  }

  // LEADERBOARDS
  static async updateLeaderboards(): Promise<void> {
    // This would be called periodically to update leaderboard data
    const periods: Array<'daily' | 'weekly' | 'monthly' | 'all_time'> = ['daily', 'weekly', 'monthly', 'all_time'];
    const categories: Array<'xp' | 'quests_completed' | 'collections' | 'heritage_duels'> = ['xp', 'quests_completed', 'collections', 'heritage_duels'];

    for (const period of periods) {
      for (const category of categories) {
        const leaderboardKey = `${category}_${period}`;
        
        // Mock leaderboard data - in real implementation, this would aggregate from database
        const entries: LeaderboardEntry[] = [
          {
            rank: 1,
            userId: 'user1',
            username: 'CulturalExplorer',
            avatar: { region: 'rajasthani', style: 'traditional', baseColor: '#FF6B35' },
            score: 2500,
            change: 0
          },
          {
            rank: 2,
            userId: 'user2',
            username: 'HeritageHunter',
            avatar: { region: 'bengali', style: 'traditional', baseColor: '#8B5CF6' },
            score: 2200,
            change: 1
          },
          {
            rank: 3,
            userId: 'user3',
            username: 'TraditionKeeper',
            avatar: { region: 'punjabi', style: 'traditional', baseColor: '#F59E0B' },
            score: 1900,
            change: -1
          }
        ];

        const leaderboard: Leaderboard = {
          period,
          category,
          entries,
          lastUpdated: new Date()
        };

        this.leaderboards.set(leaderboardKey, leaderboard);
      }
    }

    console.log('Leaderboards updated');
  }

  static async getLeaderboard(
    category: string, 
    period: 'daily' | 'weekly' | 'monthly' | 'all_time'
  ): Promise<Leaderboard | null> {
    const key = `${category}_${period}`;
    return this.leaderboards.get(key) || null;
  }

  // Get active duels for a user
  static async getActiveDuels(userId: string): Promise<HeritageDuel[]> {
    const userDuels = Array.from(this.duels.values()).filter(duel => 
      (duel.player1Id === userId || duel.player2Id === userId) &&
      duel.status !== 'completed'
    );
    return userDuels;
  }

  // Get available guilds (not full)
  static async getAvailableGuilds(): Promise<Guild[]> {
    return Array.from(this.guilds.values()).filter(guild => 
      guild.memberCount < 50 // Default max members
    );
  }

  static async getUserRanking(
    userId: string, 
    category: string, 
    period: 'daily' | 'weekly' | 'monthly' | 'all_time'
  ): Promise<{ rank: number; score: number } | null> {
    const leaderboard = await this.getLeaderboard(category, period);
    if (!leaderboard) return null;

    const entry = leaderboard.entries.find(e => e.userId === userId);
    return entry ? { rank: entry.rank, score: entry.score } : null;
  }

  // Initialize sample data
  static async initializeSampleData(): Promise<void> {
    // Create sample expeditions
    await this.createExpedition(
      "Restore the Red Fort",
      "Help restore the majestic Red Fort to its former glory",
      "Red Fort, Delhi",
      4
    );

    await this.createExpedition(
      "Hampi Archaeological Survey",
      "Uncover the secrets of the Vijayanagara Empire",
      "Hampi, Karnataka",
      3
    );

    // Create sample guilds
    await this.createGuild(
      "Rajasthan Royal Guards",
      "Rajasthan",
      "Protecting the royal heritage of Rajasthan",
      "founder1"
    );

    await this.createGuild(
      "Bengal Tigers",
      "West Bengal",
      "Preserving Bengali culture and traditions",
      "founder2"
    );

    // Update leaderboards
    await this.updateLeaderboards();

    console.log('Sample multiplayer data initialized');
  }

  // Get multiplayer statistics
  static async getMultiplayerStats(): Promise<{
    activeDuels: number;
    completedDuels: number;
    availableExpeditions: number;
    completedExpeditions: number;
    totalGuilds: number;
    totalGuildMembers: number;
  }> {
    const duelsArray = Array.from(this.duels.values());
    const expeditionsArray = Array.from(this.expeditions.values());

    return {
      activeDuels: duelsArray.filter(d => d.status === 'in_progress').length,
      completedDuels: duelsArray.filter(d => d.status === 'completed').length,
      availableExpeditions: expeditionsArray.filter(e => e.status === 'recruiting').length,
      completedExpeditions: expeditionsArray.filter(e => e.status === 'completed').length,
      totalGuilds: this.guilds.size,
      totalGuildMembers: this.guildMemberships.size
    };
  }
}