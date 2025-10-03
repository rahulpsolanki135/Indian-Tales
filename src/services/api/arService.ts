import { ARExperience, GeolocationCoordinates, QuestReward } from '@/types/game';

export class ARService {
  private static arExperiences = new Map<string, ARExperience>();
  private static userARProgress = new Map<string, Map<string, number>>(); // userId -> experienceId -> progress

  // Initialize AR experiences
  static async initializeARExperiences(): Promise<void> {
    const experiences: ARExperience[] = [
      // Treasure Hunt Experiences
      {
        id: 'treasure_hunt_taj_mahal',
        type: 'treasure_hunt',
        name: 'Taj Mahal Hidden Treasures',
        description: 'Use AR to find hidden treasures around the Taj Mahal complex',
        location: {
          latitude: 27.1751,
          longitude: 78.0421,
          radius: 1000 // 1km radius
        },
        requirements: ['Level 5 or higher', 'Location services enabled'],
        rewards: [
          { type: 'xp', value: 300, name: 'Treasure Hunter XP', description: '300 XP for treasure hunting' },
          { type: 'item', value: 'taj_treasure_chest', name: 'Taj Treasure Chest', description: 'Legendary treasure collection' }
        ],
        isActive: true,
        difficultyLevel: 3
      },
      {
        id: 'treasure_hunt_red_fort',
        type: 'treasure_hunt',
        name: 'Red Fort Archaeological Hunt',
        description: 'Discover ancient artifacts hidden in the Red Fort using AR technology',
        location: {
          latitude: 28.6562,
          longitude: 77.2410,
          radius: 800
        },
        requirements: ['Level 3 or higher', 'Location services enabled'],
        rewards: [
          { type: 'xp', value: 250, name: 'Archaeological XP', description: '250 XP for archaeology' },
          { type: 'item', value: 'mughal_artifact', name: 'Mughal Artifact', description: 'Rare historical artifact' }
        ],
        isActive: true,
        difficultyLevel: 2
      },
      // Monument Builder Experiences
      {
        id: 'monument_builder_hampi',
        type: 'monument_builder',
        name: 'Rebuild Hampi Temple',
        description: 'Use AR to reconstruct the ancient Vijayanagara temple architecture',
        requirements: ['Architecture skill level 5', 'AR-capable device'],
        rewards: [
          { type: 'xp', value: 500, name: 'Architecture Master XP', description: '500 XP in Architecture' },
          { type: 'badge', value: 'master_builder', name: 'Master Builder', description: 'Elite construction badge' },
          { type: 'avatar_item', value: 'architect_tools', name: 'Architect Tools', description: 'Professional builder equipment' }
        ],
        isActive: true,
        difficultyLevel: 4
      },
      {
        id: 'monument_builder_konark',
        type: 'monument_builder',
        name: 'Konark Sun Temple Restoration',
        description: 'Restore the magnificent Sun Temple using AR construction techniques',
        requirements: ['Architecture skill level 10', 'AR-capable device'],
        rewards: [
          { type: 'xp', value: 750, name: 'Master Architect XP', description: '750 XP in Architecture' },
          { type: 'badge', value: 'sun_temple_restorer', name: 'Sun Temple Restorer', description: 'Legendary restoration badge' },
          { type: 'item', value: 'sun_temple_model', name: '3D Sun Temple Model', description: 'Detailed architectural model' }
        ],
        isActive: true,
        difficultyLevel: 5
      },
      // Festival Simulator Experiences
      {
        id: 'festival_simulator_holi',
        type: 'festival_simulator',
        name: 'Holi AR Celebration',
        description: 'Experience the colors of Holi festival through immersive AR',
        requirements: ['Level 2 or higher'],
        rewards: [
          { type: 'xp', value: 200, name: 'Festival XP', description: '200 XP for festival participation' },
          { type: 'badge', value: 'holi_2024', name: 'Holi Celebrant 2024', description: 'Festival participation badge' },
          { type: 'avatar_item', value: 'holi_colors', name: 'Holi Color Pack', description: 'Colorful avatar enhancement' }
        ],
        isActive: true,
        difficultyLevel: 1
      },
      {
        id: 'festival_simulator_durga_puja',
        type: 'festival_simulator',
        name: 'Durga Puja AR Experience',
        description: 'Participate in the grand Durga Puja celebration through AR',
        requirements: ['Level 4 or higher'],
        rewards: [
          { type: 'xp', value: 350, name: 'Cultural Festival XP', description: '350 XP for cultural participation' },
          { type: 'badge', value: 'durga_devotee', name: 'Durga Devotee', description: 'Religious festival badge' },
          { type: 'item', value: 'durga_blessing', name: 'Durga\'s Blessing', description: 'Sacred blessing artifact' }
        ],
        isActive: true,
        difficultyLevel: 3
      },
      {
        id: 'festival_simulator_ganesh_chaturthi',
        type: 'festival_simulator',
        name: 'Ganesh Chaturthi AR Immersion',
        description: 'Join the Ganesh Chaturthi festivities in virtual reality',
        requirements: ['Level 3 or higher'],
        rewards: [
          { type: 'xp', value: 300, name: 'Religious Festival XP', description: '300 XP for religious participation' },
          { type: 'badge', value: 'ganesh_devotee', name: 'Ganesh Devotee', description: 'Ganesh festival badge' },
          { type: 'avatar_item', value: 'ganesh_ornament', name: 'Ganesh Ornament', description: 'Sacred avatar decoration' }
        ],
        isActive: true,
        difficultyLevel: 2
      }
    ];

    experiences.forEach(exp => {
      this.arExperiences.set(exp.id, exp);
    });

    console.log('AR experiences initialized:', experiences.length);
  }

  // Get available AR experiences for user
  static async getAvailableARExperiences(
    userId: string, 
    userLevel: number,
    userLocation?: GeolocationCoordinates
  ): Promise<ARExperience[]> {
    const allExperiences = Array.from(this.arExperiences.values()).filter(exp => exp.isActive);
    
    return allExperiences.filter(exp => {
      // Check level requirements
      const levelMatch = exp.requirements.some(req => {
        const levelMatch = req.match(/Level (\d+) or higher/);
        return levelMatch ? parseInt(levelMatch[1]) <= userLevel : true;
      });

      // Check location requirements for location-based experiences
      if (exp.location && userLocation) {
        const distance = this.calculateDistance(
          userLocation.latitude, userLocation.longitude,
          exp.location.latitude, exp.location.longitude
        );
        return levelMatch && distance <= exp.location.radius;
      }

      return levelMatch;
    });
  }

  // Start AR experience
  static async startARExperience(userId: string, experienceId: string): Promise<boolean> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience || !experience.isActive) {
      return false;
    }

    if (!this.userARProgress.has(userId)) {
      this.userARProgress.set(userId, new Map());
    }

    const userProgress = this.userARProgress.get(userId)!;
    userProgress.set(experienceId, 0);

    console.log(`AR experience started: ${experience.name} for user ${userId}`);
    return true;
  }

  // Update AR experience progress
  static async updateARProgress(
    userId: string, 
    experienceId: string, 
    progressIncrement: number
  ): Promise<{ completed: boolean; newProgress: number }> {
    const userProgress = this.userARProgress.get(userId);
    if (!userProgress || !userProgress.has(experienceId)) {
      return { completed: false, newProgress: 0 };
    }

    const currentProgress = userProgress.get(experienceId)!;
    const newProgress = Math.min(100, currentProgress + progressIncrement);
    userProgress.set(experienceId, newProgress);

    const completed = newProgress >= 100;
    if (completed) {
      await this.completeARExperience(userId, experienceId);
    }

    return { completed, newProgress };
  }

  // Complete AR experience
  private static async completeARExperience(userId: string, experienceId: string): Promise<void> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience) return;

    // Award rewards (this would integrate with other services)
    console.log(`AR experience completed: ${experience.name} by user ${userId}`);
    console.log('Rewards awarded:', experience.rewards);

    // Create completion event
    // In a real implementation, this would trigger actual reward distribution
  }

  // Get user's AR progress
  static async getUserARProgress(userId: string): Promise<{
    experienceId: string;
    experienceName: string;
    progress: number;
    completed: boolean;
  }[]> {
    const userProgress = this.userARProgress.get(userId) || new Map();
    const progressList: {
      experienceId: string;
      experienceName: string;
      progress: number;
      completed: boolean;
    }[] = [];

    userProgress.forEach((progress, experienceId) => {
      const experience = this.arExperiences.get(experienceId);
      if (experience) {
        progressList.push({
          experienceId,
          experienceName: experience.name,
          progress,
          completed: progress >= 100
        });
      }
    });

    return progressList;
  }

  // Check if device supports AR
  static async checkARSupport(): Promise<{
    supported: boolean;
    features: {
      webXR: boolean;
      geolocation: boolean;
      camera: boolean;
      accelerometer: boolean;
      gyroscope: boolean;
    };
  }> {
    // Mock AR support check - in real implementation, this would use WebXR API
    const features = {
      webXR: 'xr' in navigator,
      geolocation: 'geolocation' in navigator,
      camera: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
      accelerometer: 'DeviceMotionEvent' in window,
      gyroscope: 'DeviceOrientationEvent' in window
    };

    const supported = features.webXR && features.camera;

    return { supported, features };
  }

  // Get AR experience by type
  static async getARExperiencesByType(type: 'treasure_hunt' | 'monument_builder' | 'festival_simulator'): Promise<ARExperience[]> {
    return Array.from(this.arExperiences.values()).filter(exp => exp.type === type && exp.isActive);
  }

  // Treasure Hunt specific methods
  static async startTreasureHunt(
    userId: string, 
    experienceId: string, 
    userLocation: GeolocationCoordinates
  ): Promise<{
    started: boolean;
    treasureLocations?: GeolocationCoordinates[];
    hints?: string[];
  }> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience || experience.type !== 'treasure_hunt') {
      return { started: false };
    }

    // Check if user is within the required area
    if (experience.location) {
      const distance = this.calculateDistance(
        userLocation.latitude, userLocation.longitude,
        experience.location.latitude, experience.location.longitude
      );

      if (distance > experience.location.radius) {
        return { started: false };
      }
    }

    await this.startARExperience(userId, experienceId);

    // Generate treasure locations (mock data)
    const treasureLocations = this.generateTreasureLocations(experience.location!, 5);
    const hints = [
      "Look for the ancient inscription near the main entrance",
      "Search beneath the marble fountain in the gardens",
      "The treasure lies where shadows meet at noon",
      "Find the hidden chamber behind the reflecting pool",
      "Seek the golden ornament at the highest minaret"
    ];

    return {
      started: true,
      treasureLocations,
      hints
    };
  }

  // Monument Builder specific methods
  static async startMonumentBuilder(
    userId: string, 
    experienceId: string
  ): Promise<{
    started: boolean;
    blueprint?: any;
    components?: any[];
  }> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience || experience.type !== 'monument_builder') {
      return { started: false };
    }

    // Initialize progress for this user if not exists
    if (!this.userARProgress.has(userId)) {
      this.userARProgress.set(userId, new Map());
    }
    
    const userProgress = this.userARProgress.get(userId)!;
    userProgress.set(experienceId, 0);

    return {
      started: true,
      blueprint: await this.getMonumentBlueprint(experienceId),
      components: []
    };
  }

  static async getMonumentBlueprint(experienceId: string): Promise<{
    blueprint?: {
      components: Array<{
        id: string;
        name: string;
        type: 'foundation' | 'wall' | 'pillar' | 'dome' | 'decoration';
        position: { x: number; y: number; z: number };
        rotation: { x: number; y: number; z: number };
        scale: { x: number; y: number; z: number };
      }>;
      instructions: string[];
    };
  }> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience || experience.type !== 'monument_builder') {
      return {};
    }

    // Mock blueprint data
    const blueprint = {
      components: [
        {
          id: 'foundation_1',
          name: 'Temple Foundation',
          type: 'foundation' as const,
          position: { x: 0, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 },
          scale: { x: 10, y: 1, z: 10 }
        },
        {
          id: 'pillar_1',
          name: 'Main Pillar',
          type: 'pillar' as const,
          position: { x: -3, y: 1, z: -3 },
          rotation: { x: 0, y: 0, z: 0 },
          scale: { x: 1, y: 5, z: 1 }
        },
        {
          id: 'dome_1',
          name: 'Central Dome',
          type: 'dome' as const,
          position: { x: 0, y: 6, z: 0 },
          rotation: { x: 0, y: 0, z: 0 },
          scale: { x: 4, y: 3, z: 4 }
        }
      ],
      instructions: [
        "Start with laying the foundation stones",
        "Erect the supporting pillars at marked positions",
        "Construct the walls connecting the pillars",
        "Install the central dome structure",
        "Add decorative elements and carvings"
      ]
    };

    return { blueprint };
  }

  // Festival Simulator specific methods
  static async joinFestivalSimulation(
    userId: string, 
    experienceId: string
  ): Promise<{
    joined: boolean;
    festivalElements?: {
      music: string[];
      dances: string[];
      rituals: string[];
      foods: string[];
    };
  }> {
    const experience = this.arExperiences.get(experienceId);
    if (!experience || experience.type !== 'festival_simulator') {
      return { joined: false };
    }

    await this.startARExperience(userId, experienceId);

    // Festival-specific elements based on the experience
    let festivalElements;
    if (experienceId.includes('holi')) {
      festivalElements = {
        music: ['Holi songs', 'Folk music', 'Dhol beats'],
        dances: ['Holi dance', 'Folk dance', 'Group dancing'],
        rituals: ['Color throwing', 'Holika burning', 'Prayers'],
        foods: ['Gujiya', 'Thandai', 'Sweets']
      };
    } else if (experienceId.includes('durga_puja')) {
      festivalElements = {
        music: ['Dhak sounds', 'Bengali songs', 'Aarti music'],
        dances: ['Dhunuchi dance', 'Cultural performances'],
        rituals: ['Pushpanjali', 'Aarti', 'Sindoor khela'],
        foods: ['Bhog', 'Fish curry', 'Sweets']
      };
    } else {
      festivalElements = {
        music: ['Traditional songs', 'Religious chants'],
        dances: ['Classical dance', 'Folk performances'],
        rituals: ['Prayers', 'Offerings'],
        foods: ['Traditional sweets', 'Festive meals']
      };
    }

    return {
      joined: true,
      festivalElements
    };
  }

  // Utility methods
  private static calculateDistance(
    lat1: number, lon1: number, 
    lat2: number, lon2: number
  ): number {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  }

  private static generateTreasureLocations(
    center: GeolocationCoordinates, 
    count: number
  ): GeolocationCoordinates[] {
    const locations: GeolocationCoordinates[] = [];
    const radiusKm = center.radius / 1000;

    for (let i = 0; i < count; i++) {
      // Generate random points within the radius
      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * radiusKm;
      
      const deltaLat = distance * Math.cos(angle) / 111; // Rough conversion
      const deltaLng = distance * Math.sin(angle) / (111 * Math.cos(center.latitude * Math.PI / 180));

      locations.push({
        latitude: center.latitude + deltaLat,
        longitude: center.longitude + deltaLng,
        radius: 50 // 50 meter radius for treasure detection
      });
    }

    return locations;
  }

  // Get AR statistics
  static async getARStats(): Promise<{
    totalExperiences: number;
    treasureHunts: number;
    monumentBuilders: number;
    festivalSimulators: number;
    activeExperiences: number;
  }> {
    const experiences = Array.from(this.arExperiences.values());
    
    return {
      totalExperiences: experiences.length,
      treasureHunts: experiences.filter(e => e.type === 'treasure_hunt').length,
      monumentBuilders: experiences.filter(e => e.type === 'monument_builder').length,
      festivalSimulators: experiences.filter(e => e.type === 'festival_simulator').length,
      activeExperiences: experiences.filter(e => e.isActive).length
    };
  }
}