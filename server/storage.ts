import { users, type User, type InsertUser } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Cultural periods
  getAllCulturalPeriods(): Promise<any[]>;
  getCulturalPeriodById(id: string): Promise<any | undefined>;
  
  // Material culture
  getMaterialCulture(filters: { periodId?: string; type?: string; spatialComplexity?: number }): Promise<any[]>;
  getMaterialCultureById(id: number): Promise<any | undefined>;
  
  // Lessons
  getLessons(filters: { gradeLevel?: string; periodId?: string; spatialComplexity?: number }): Promise<any[]>;
  getLessonById(id: number): Promise<any | undefined>;
  
  // Enhanced Myths System
  getMyths(filters: { 
    periodId?: string; 
    spatialComplexity?: number;
    archetype?: string;
    mathematicalTheme?: string;
    gradeLevel?: string;
  }): Promise<any[]>;
  getMythById(id: string): Promise<any | undefined>;
  
  // Motifs
  getMotifs(): Promise<any[]>;
  getMotifById(id: string): Promise<any | undefined>;
  getMythMotifs(mythId: string): Promise<any[]>;
  
  // Narrative Arcs
  getNarrativeArcs(): Promise<any[]>;
  getNarrativeArcById(id: string): Promise<any | undefined>;
  getArcMythNodes(arcId: string): Promise<any[]>;
  
  // Myth Connections
  getMythConnections(mythId: string): Promise<any[]>;
  getMythMaterialCulture(mythId: string): Promise<any[]>;
  
  // Spatial complexity
  getSpatialComplexityLevels(): Promise<any[]>;
  
  // Achievements
  getAchievements(): Promise<any[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private culturalPeriods: Map<string, any>;
  private materialCulture: Map<number, any>;
  private lessons: Map<number, any>;
  private myths: Map<string, any>;
  private motifs: Map<string, any>;
  private narrativeArcs: Map<string, any>;
  private mythMotifs: Map<string, any[]>; // mythId -> motif relationships
  private arcMythNodes: Map<string, any[]>; // arcId -> ordered myth nodes
  private mythConnections: Map<string, any[]>; // mythId -> related myths
  private mythMaterialCulture: Map<string, any[]>; // mythId -> related artifacts
  private spatialComplexity: Map<number, any>;
  private achievements: Map<string, any>;
  currentId: number;

  constructor() {
    this.users = new Map();
    this.culturalPeriods = new Map();
    this.materialCulture = new Map();
    this.lessons = new Map();
    this.myths = new Map();
    this.motifs = new Map();
    this.narrativeArcs = new Map();
    this.mythMotifs = new Map();
    this.arcMythNodes = new Map();
    this.mythConnections = new Map();
    this.mythMaterialCulture = new Map();
    this.spatialComplexity = new Map();
    this.achievements = new Map();
    this.currentId = 1;
    this.initializeData();
  }

  private initializeData() {
    // Initialize cultural periods
    const periods = [
      {
        id: 'prehistory',
        name: 'Prehistoric Era',
        description: 'Cave art and early pattern recognition (40,000+ BCE)',
        timeRange: '40,000+ BCE',
        location: 'Global cave sites',
        colorPalette: { primary: '#8B4513', secondary: '#D2691E', accent: '#F4A460' },
        visualStyle: 'Earth tones and natural patterns',
        culturalAesthetic: 'Raw natural expression and pattern discovery',
        spatialComplexityMin: 0,
        spatialComplexityMax: 1,
        sortOrder: 1,
        isActive: true
      },
      {
        id: 'mesopotamia',
        name: 'Mesopotamian Civilization',
        description: 'First cities and geometric architecture (3500-500 BCE)',
        timeRange: '3500-500 BCE',
        location: 'Tigris-Euphrates River Valley',
        colorPalette: { primary: '#B8860B', secondary: '#DAA520', accent: '#FFD700' },
        visualStyle: 'Geometric precision and urban planning',
        culturalAesthetic: 'Organized complexity and mathematical order',
        spatialComplexityMin: 1,
        spatialComplexityMax: 3,
        sortOrder: 2,
        isActive: true
      },
      {
        id: 'ancient_egypt',
        name: 'Ancient Egypt',
        description: 'Sacred geometry and pyramid construction (3100-30 BCE)',
        timeRange: '3100-30 BCE',
        location: 'Nile River Valley',
        colorPalette: { primary: '#DAA520', secondary: '#B8860B', accent: '#FFD700' },
        visualStyle: 'Monumental and proportional',
        culturalAesthetic: 'Divine order and eternal geometry',
        spatialComplexityMin: 2,
        spatialComplexityMax: 4,
        sortOrder: 3,
        isActive: true
      },
      {
        id: 'islamic_golden_age',
        name: 'Islamic Golden Age',
        description: 'Mathematical perfection in geometric art (800-1400 CE)',
        timeRange: '800-1400 CE',
        location: 'Middle East, North Africa, Iberia',
        colorPalette: { primary: '#4682B4', secondary: '#6495ED', accent: '#87CEEB' },
        visualStyle: 'Infinite tessellation and mathematical precision',
        culturalAesthetic: 'Divine unity through geometric complexity',
        spatialComplexityMin: 3,
        spatialComplexityMax: 5,
        sortOrder: 4,
        isActive: true
      }
    ];

    periods.forEach(period => this.culturalPeriods.set(period.id, period));

    // Initialize spatial complexity levels
    const scLevels = [
      {
        level: 0,
        name: 'Pattern Recognition',
        description: 'Basic dots, lines, and simple shapes',
        mathematicalConcepts: ['counting', 'pattern recognition', 'symmetry awareness'],
        cognitiveSkills: ['visual matching', 'simple counting'],
        artisticTechniques: ['finger painting', 'mark making'],
        masteryIndicators: ['can identify same vs different', 'can create simple patterns']
      },
      {
        level: 1,
        name: 'Shape Identification',
        description: 'Basic geometric shapes and simple combinations',
        mathematicalConcepts: ['circles', 'triangles', 'squares', 'bilateral symmetry'],
        cognitiveSkills: ['shape recognition', 'symmetry detection'],
        artisticTechniques: ['geometric drawing', 'shape combination'],
        masteryIndicators: ['can name basic shapes', 'can create symmetrical designs']
      },
      {
        level: 2,
        name: 'Complex Arrangements',
        description: 'Patterns and arrangements of multiple shapes',
        mathematicalConcepts: ['tessellation', 'repetition', 'grid systems'],
        cognitiveSkills: ['pattern prediction', 'spatial arrangement'],
        artisticTechniques: ['pattern creation', 'grid-based design'],
        masteryIndicators: ['can continue complex patterns', 'can design tessellations']
      },
      {
        level: 3,
        name: 'Proportional Systems',
        description: 'Mathematical relationships and proportions',
        mathematicalConcepts: ['golden ratio', 'proportion', 'scaling'],
        cognitiveSkills: ['proportional reasoning', 'mathematical relationships'],
        artisticTechniques: ['proportional drawing', 'architectural planning'],
        masteryIndicators: ['can use proportional systems', 'can analyze mathematical relationships in art']
      },
      {
        level: 4,
        name: 'Advanced Geometry',
        description: 'Complex mathematical and artistic integration',
        mathematicalConcepts: ['perspective', 'advanced symmetry', 'geometric construction'],
        cognitiveSkills: ['spatial transformation', 'mathematical visualization'],
        artisticTechniques: ['perspective drawing', 'complex geometric construction'],
        masteryIndicators: ['can create mathematical art', 'can analyze geometric principles in culture']
      },
      {
        level: 5,
        name: 'Mathematical Innovation',
        description: 'Creating new mathematical art forms',
        mathematicalConcepts: ['algorithmic thinking', 'mathematical creativity'],
        cognitiveSkills: ['innovative problem solving', 'cross-cultural synthesis'],
        artisticTechniques: ['algorithmic art', 'cultural fusion'],
        masteryIndicators: ['can innovate new forms', 'can synthesize across cultures']
      }
    ];

    scLevels.forEach(level => this.spatialComplexity.set(level.level, level));

    // Initialize material culture
    const patternQuestMaterials = [
      // PREHISTORIC ERA
      {
        id: 1,
        periodId: 'prehistory',
        name: 'Lascaux Cave Paintings',
        type: 'cave_art',
        description: 'Animal paintings showing early pattern recognition',
        significance: 'First evidence of human artistic and mathematical thinking',
        primaryImageUrl: '/images/lascaux-animals.jpg',
        geometricFeatures: ['bilateral symmetry', 'pattern recognition'],
        spatialComplexity: 0,
        mathematicalConcepts: ['symmetry', 'counting'],
        creationPurpose: 'Artistic expression and record keeping',
        socialSignificance: 'Community identity and storytelling',
        craftingTechniques: ['earth pigments', 'finger painting']
      },
      {
        id: 2,
        periodId: 'prehistory',
        name: 'Ishango Bone',
        type: 'counting_tool',
        description: 'Notched bone showing early counting systems',
        significance: 'Evidence of mathematical thinking 20,000 years ago',
        primaryImageUrl: '/images/ishango-bone.jpg',
        geometricFeatures: ['tally marks', 'grouping patterns'],
        spatialComplexity: 0,
        mathematicalConcepts: ['counting', 'number sequences'],
        creationPurpose: 'Counting and calendar tracking',
        socialSignificance: 'Mathematical record keeping',
        craftingTechniques: ['bone carving', 'precise notching']
      },
      {
        id: 3,
        periodId: 'mesopotamia',
        name: 'Mesopotamian Cylinder Seals',
        type: 'narrative_art',
        description: 'Rolling seals creating continuous narrative patterns',
        significance: 'First repeating story patterns and identity systems',
        primaryImageUrl: '/images/cylinder-seals.jpg',
        geometricFeatures: ['continuous patterns', 'narrative loops'],
        spatialComplexity: 2,
        mathematicalConcepts: ['repetition', 'sequence', 'proportion'],
        creationPurpose: 'Identity verification and storytelling',
        socialSignificance: 'Legal and narrative systems',
        craftingTechniques: ['stone carving', 'cylinder construction']
      },
      {
        id: 4,
        periodId: 'mesopotamia',
        name: 'Ziggurat of Ur',
        type: 'architecture',
        description: 'Step pyramid temple with mathematical proportions',
        significance: 'Architectural mathematics and sacred geometry',
        primaryImageUrl: '/images/ziggurat-ur.jpg',
        geometricFeatures: ['stepped progression', 'square base', 'proportional scaling'],
        spatialComplexity: 2,
        mathematicalConcepts: ['geometric progression', 'proportion', 'architectural geometry'],
        creationPurpose: 'Religious temple and astronomical observatory',
        socialSignificance: 'Center of community and religious life',
        craftingTechniques: ['mud brick construction', 'geometric planning']
      },
      {
        id: 5,
        periodId: 'ancient_egypt',
        name: 'Great Pyramid of Giza',
        type: 'architecture',
        description: 'Pyramid incorporating golden ratio and sacred geometry',
        significance: 'Mathematical precision in monumental architecture',
        primaryImageUrl: '/images/great-pyramid.jpg',
        geometricFeatures: ['golden ratio', 'precise triangular geometry', 'cardinal alignment'],
        spatialComplexity: 3,
        mathematicalConcepts: ['golden ratio', 'geometric precision', 'astronomical alignment'],
        creationPurpose: 'Eternal tomb and spiritual monument',
        socialSignificance: 'Divine kingship and afterlife beliefs',
        craftingTechniques: ['precise stone cutting', 'mathematical planning']
      },
      {
        id: 6,
        periodId: 'ancient_egypt',
        name: 'Egyptian Grid System',
        type: 'artistic_method',
        description: '18-square grid for proportional figure drawing',
        significance: 'Mathematical system for perfect human proportions',
        primaryImageUrl: '/images/egyptian-grid.jpg',
        geometricFeatures: ['proportional grid', 'mathematical ratios', 'human proportions'],
        spatialComplexity: 3,
        mathematicalConcepts: ['proportion', 'ratio', 'measurement systems'],
        creationPurpose: 'Standardized artistic representation',
        socialSignificance: 'Cultural aesthetic standards and artistic training',
        craftingTechniques: ['grid construction', 'proportional measurement']
      },
      {
        id: 7,
        periodId: 'islamic_golden_age',
        name: 'Alhambra Tessellation Patterns',
        type: 'architectural_decoration',
        description: 'Infinite geometric patterns covering palace walls',
        significance: 'Mathematical perfection in decorative art',
        primaryImageUrl: '/images/alhambra-patterns.jpg',
        geometricFeatures: ['8-fold symmetry', 'infinite tessellation', 'star patterns'],
        spatialComplexity: 4,
        mathematicalConcepts: ['symmetry groups', 'tessellation theory', 'infinite patterns'],
        creationPurpose: 'Aesthetic decoration and spiritual contemplation',
        socialSignificance: 'Islamic artistic and mathematical achievement',
        craftingTechniques: ['geometric construction', 'precise tile work']
      }
    ];

    patternQuestMaterials.forEach(material => this.materialCulture.set(material.id, material));

    // Initialize sample lessons
    const sampleLessons = [
      {
        id: 1,
        periodId: 'prehistory',
        title: 'Finding Patterns in Nature',
        spatialComplexity: 0,
        mathematicalObjective: 'Recognize dots, spots, and stripes in animal patterns',
        artisticObjective: 'Create art using natural pattern inspiration',
        unifiedLearningGoal: 'Understand how pattern recognition connects mathematical thinking to artistic expression',
        estimatedDuration: 45,
        gradeLevel: 'K-1',
        isActive: true,
        spatialThinkingChallenges: ['Identify patterns in animal markings'],
        artisticCreationTasks: ['Create finger paintings with spotted patterns'],
        mathematicalAnalysisTasks: ['Count and describe pattern elements'],
        spatialComplexityDemonstration: 'Student can identify and recreate simple natural patterns',
        crossDisciplinaryConnections: ['Math: Pattern recognition', 'Art: Natural inspiration', 'Science: Animal biology'],
        openingHook: 'Did you know ancient cave artists were the first pattern detectives?',
        culturalImmersion: { period: 'Cave art era', setting: 'Prehistoric caves' },
        problemScenario: 'You are a cave artist discovering patterns in the animals around you'
      },
      {
        id: 2,
        periodId: 'mesopotamia',
        title: 'Two River Patterns',
        spatialComplexity: 2,
        mathematicalObjective: 'Understand geometric patterns in river systems',
        artisticObjective: 'Create art representing river flow patterns',
        unifiedLearningGoal: 'See how water geometry inspired Mesopotamian civilization planning',
        estimatedDuration: 45,
        gradeLevel: '2-3',
        isActive: true,
        spatialThinkingChallenges: ['Analyze river intersection patterns'],
        artisticCreationTasks: ['Draw river maps with geometric accuracy'],
        mathematicalAnalysisTasks: ['Measure angles and flow patterns'],
        spatialComplexityDemonstration: 'Student can analyze and recreate river system geometry',
        crossDisciplinaryConnections: ['Math: Geometric analysis', 'Art: Map making', 'Geography: River systems'],
        openingHook: 'How did two rivers create the first great civilization?',
        culturalImmersion: { period: 'Ancient Mesopotamia', setting: 'Between the rivers' },
        problemScenario: 'You are a Mesopotamian architect planning the first city'
      },
      {
        id: 3,
        periodId: 'ancient_egypt',
        title: 'Pyramid Building Mathematics',
        spatialComplexity: 3,
        mathematicalObjective: 'Understand golden ratio and pyramid geometry',
        artisticObjective: 'Design pyramid structures using mathematical proportions',
        unifiedLearningGoal: 'Discover how mathematical precision creates timeless architectural beauty',
        estimatedDuration: 60,
        gradeLevel: '4-5',
        isActive: true,
        spatialThinkingChallenges: ['Calculate pyramid proportions and angles'],
        artisticCreationTasks: ['Design pyramid structures with perfect proportions'],
        mathematicalAnalysisTasks: ['Apply golden ratio to architectural design'],
        spatialComplexityDemonstration: 'Student can create proportionally accurate pyramid designs',
        crossDisciplinaryConnections: ['Math: Golden ratio', 'Art: Architectural design', 'History: Egyptian civilization'],
        openingHook: 'What mathematical secret made the pyramids last forever?',
        culturalImmersion: { period: 'Ancient Egypt', setting: 'Giza plateau construction site' },
        problemScenario: 'You are an Egyptian architect designing a tomb for eternity'
      }
    ];

    sampleLessons.forEach(lesson => this.lessons.set(lesson.id, lesson));

    // Initialize myths
    const myths = [
      {
        id: 'isis_geometry',
        periodId: 'ancient_egypt',
        title: 'Isis and the Sacred Circle',
        description: 'How Isis used perfect circles to protect Egypt',
        spatialComplexity: 1,
        moralLesson: 'Perfection comes through understanding mathematical beauty',
        geometricElements: ['circles', 'protection patterns'],
        storyContent: 'Long ago, the goddess Isis needed to protect Egypt from chaos. She discovered that perfect circles had magical protective power...'
      },
      {
        id: 'marduk_patterns',
        periodId: 'mesopotamia',
        title: 'Marduk and the City Grid',
        description: 'How Marduk organized chaos into geometric city patterns',
        spatialComplexity: 2,
        moralLesson: 'Organization and planning create harmony',
        geometricElements: ['grid systems', 'urban planning'],
        storyContent: 'When Marduk defeated the chaos monster, he used geometric grids to create the first ordered city...'
      }
    ];

    myths.forEach(myth => this.myths.set(myth.id, myth));

    console.log('📚 Initialized storage with comprehensive catalog:');
    console.log(`   • ${periods.length} cultural periods`);
    console.log(`   • ${scLevels.length} spatial complexity levels`);
    console.log(`   • ${patternQuestMaterials.length} material culture items`);
    console.log(`   • ${sampleLessons.length} sample lessons`);
    console.log(`   • ${myths.length} mythological stories`);
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { 
      id,
      username: insertUser.username,
      email: insertUser.email || null,
      grade: insertUser.grade,
      role: insertUser.role || 'student',
      createdAt: new Date(),
      updatedAt: new Date(),
      lastActive: new Date(),
      preferences: {}
    };
    this.users.set(id, user);
    return user;
  }

  // Cultural periods
  async getAllCulturalPeriods(): Promise<any[]> {
    return Array.from(this.culturalPeriods.values());
  }

  async getCulturalPeriodById(id: string): Promise<any | undefined> {
    return this.culturalPeriods.get(id);
  }

  // Material culture
  async getMaterialCulture(filters: { periodId?: string; type?: string; spatialComplexity?: number }): Promise<any[]> {
    let results = Array.from(this.materialCulture.values());
    
    if (filters.periodId) {
      results = results.filter(item => item.periodId === filters.periodId);
    }
    if (filters.type) {
      results = results.filter(item => item.type === filters.type);
    }
    if (filters.spatialComplexity !== undefined) {
      results = results.filter(item => item.spatialComplexity === filters.spatialComplexity);
    }
    
    return results;
  }

  async getMaterialCultureById(id: number): Promise<any | undefined> {
    return this.materialCulture.get(id);
  }

  // Lessons
  async getLessons(filters: { gradeLevel?: string; periodId?: string; spatialComplexity?: number }): Promise<any[]> {
    let results = Array.from(this.lessons.values());
    
    if (filters.gradeLevel) {
      results = results.filter(lesson => lesson.gradeLevel === filters.gradeLevel);
    }
    if (filters.periodId) {
      results = results.filter(lesson => lesson.periodId === filters.periodId);
    }
    if (filters.spatialComplexity !== undefined) {
      results = results.filter(lesson => lesson.spatialComplexity === filters.spatialComplexity);
    }
    
    return results;
  }

  async getLessonById(id: number): Promise<any | undefined> {
    return this.lessons.get(id);
  }

  // Enhanced Myths System
  async getMyths(filters: { 
    periodId?: string; 
    spatialComplexity?: number;
    archetype?: string;
    mathematicalTheme?: string;
    gradeLevel?: string;
  }): Promise<any[]> {
    let results = Array.from(this.myths.values());
    
    if (filters.periodId) {
      results = results.filter(myth => myth.periodId === filters.periodId);
    }
    if (filters.spatialComplexity !== undefined) {
      results = results.filter(myth => myth.spatialComplexity === filters.spatialComplexity);
    }
    if (filters.archetype) {
      results = results.filter(myth => myth.archetype === filters.archetype);
    }
    if (filters.mathematicalTheme) {
      results = results.filter(myth => myth.mathematicalTheme === filters.mathematicalTheme);
    }
    if (filters.gradeLevel) {
      results = results.filter(myth => 
        myth.gradeAppropriate && myth.gradeAppropriate.includes(filters.gradeLevel)
      );
    }
    
    return results;
  }

  async getMythById(id: string): Promise<any | undefined> {
    return this.myths.get(id);
  }

  // Motifs
  async getMotifs(): Promise<any[]> {
    return Array.from(this.motifs.values());
  }

  async getMotifById(id: string): Promise<any | undefined> {
    return this.motifs.get(id);
  }

  async getMythMotifs(mythId: string): Promise<any[]> {
    return this.mythMotifs.get(mythId) || [];
  }

  // Narrative Arcs
  async getNarrativeArcs(): Promise<any[]> {
    return Array.from(this.narrativeArcs.values());
  }

  async getNarrativeArcById(id: string): Promise<any | undefined> {
    return this.narrativeArcs.get(id);
  }

  async getArcMythNodes(arcId: string): Promise<any[]> {
    const nodes = this.arcMythNodes.get(arcId) || [];
    return nodes.sort((a, b) => a.nodeOrder - b.nodeOrder);
  }

  // Myth Connections
  async getMythConnections(mythId: string): Promise<any[]> {
    return this.mythConnections.get(mythId) || [];
  }

  async getMythMaterialCulture(mythId: string): Promise<any[]> {
    return this.mythMaterialCulture.get(mythId) || [];
  }

  // Spatial complexity
  async getSpatialComplexityLevels(): Promise<any[]> {
    return Array.from(this.spatialComplexity.values());
  }

  // Achievements
  async getAchievements(): Promise<any[]> {
    return Array.from(this.achievements.values());
  }
}

export const storage = new MemStorage();

// Import and run population script
import('./populate-storage.js').catch(console.error);
