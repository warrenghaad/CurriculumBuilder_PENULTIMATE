import { users, type User, type InsertUser } from "@shared/schema";
import { UNIVERSAL_MOTIFS, NARRATIVE_ARCS, MYTH_ARCHETYPES, MATHEMATICAL_THEMES } from './mythTaxonomy';
import { 
  COMPREHENSIVE_MYTHS, 
  MYTH_MOTIF_CONNECTIONS, 
  ARC_MYTH_NODE_CONNECTIONS, 
  MYTH_CONNECTION_DATA, 
  MYTH_MATERIAL_CULTURE_CONNECTIONS 
} from './comprehensive-myth-seed';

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
  
  // Progress Tracking Methods
  saveStudentProgress(userId: number, progressData: any): Promise<any>;
  getStudentProgress(userId: number): Promise<any>;
  updateSkillMastery(userId: number, skillName: string, masteryData: any): Promise<any>;
  recordAssessment(assessment: any): Promise<any>;
  awardBadge(userId: number, badgeData: any): Promise<any>;
  getStudentAnalytics(userId: number): Promise<any>;
  getBadgesEarned(userId: number): Promise<any[]>;
  getAssessments(userId: number, filters?: { lessonId?: number; type?: string }): Promise<any[]>;
  trackLearningInteraction(trajectory: any): Promise<any>;
  getSkillMastery(userId: number, skillName?: string): Promise<any[]>;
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
  
  // Progress tracking maps
  private studentProgress: Map<number, any>; // userId -> progress
  private skillMastery: Map<string, any[]>; // userId_skillName -> mastery data
  private assessments: Map<number, any[]>; // userId -> assessments
  private badgesEarned: Map<number, any[]>; // userId -> badges
  private learningTrajectory: Map<number, any[]>; // userId -> trajectory data
  
  currentId: number;
  private assessmentId: number;
  private badgeId: number;
  private trajectoryId: number;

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
    
    // Initialize progress tracking maps
    this.studentProgress = new Map();
    this.skillMastery = new Map();
    this.assessments = new Map();
    this.badgesEarned = new Map();
    this.learningTrajectory = new Map();
    
    this.currentId = 1;
    this.assessmentId = 1;
    this.badgeId = 1;
    this.trajectoryId = 1;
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

    // Initialize enhanced myths with taxonomy fields
    const myths = [
      {
        id: 'isis_geometry',
        periodId: 'ancient_egypt',
        title: 'Isis and the Sacred Circle',
        description: 'How Isis used perfect circles to protect Egypt',
        spatialComplexity: 1,
        archetype: MYTH_ARCHETYPES.SACRED_GEOMETRY,
        mathematicalTheme: MATHEMATICAL_THEMES.BASIC_SHAPES,
        gradeAppropriate: ['K-1', '2-3'],
        moralLesson: 'Perfection comes through understanding mathematical beauty',
        geometricElements: ['circles', 'protection patterns'],
        storyContent: 'Long ago, the goddess Isis needed to protect Egypt from chaos. She discovered that perfect circles had magical protective power. By drawing perfect circles around temples and cities, she could keep out evil spirits and bring harmony to the land. The people learned that mathematics itself held divine power.',
        culturalContext: 'Egyptian reverence for geometric perfection in religious contexts',
        educationalFocus: 'Understanding circles and their symbolic meaning across cultures'
      },
      {
        id: 'marduk_patterns',
        periodId: 'mesopotamia',
        title: 'Marduk and the City Grid',
        description: 'How Marduk organized chaos into geometric city patterns',
        spatialComplexity: 2,
        archetype: MYTH_ARCHETYPES.ARCHITECTURAL_CHALLENGE,
        mathematicalTheme: MATHEMATICAL_THEMES.CONSTRUCTION,
        gradeAppropriate: ['2-3', '4-5'],
        moralLesson: 'Organization and planning create harmony from chaos',
        geometricElements: ['grid systems', 'urban planning', 'right angles'],
        storyContent: 'When Marduk defeated the chaos monster Tiamat, the world was left in disorder. To bring peace, Marduk invented the first city grid - straight streets meeting at right angles, with squares for markets and rectangles for houses. This geometric order became the foundation of civilization.',
        culturalContext: 'Mesopotamian innovation in urban planning and city design',
        educationalFocus: 'Grid systems and how geometric planning enables community organization'
      },
      {
        id: 'thoth_measurement',
        periodId: 'ancient_egypt',
        title: 'Thoth and the Sacred Cubit',
        description: 'How the god Thoth invented precise measurement',
        spatialComplexity: 2,
        archetype: MYTH_ARCHETYPES.MEASUREMENT_DILEMMA,
        mathematicalTheme: MATHEMATICAL_THEMES.MEASUREMENT,
        gradeAppropriate: ['2-3', '4-5'],
        moralLesson: 'Accurate measurement enables fair cooperation and great achievements',
        geometricElements: ['standard units', 'proportion', 'golden ratio'],
        storyContent: 'When the Egyptians wanted to build temples that would last forever, they needed measurements that never changed. The wise god Thoth created the Sacred Cubit - a standard length based on divine proportions. With this perfect measure, they could build pyramids that reached toward the heavens.',
        culturalContext: 'Egyptian standardization of measurement for monumental architecture',
        educationalFocus: 'Why standardized measurement systems are essential for civilization'
      },
      {
        id: 'islamic_infinity',
        periodId: 'islamic_golden_age',
        title: 'The Pattern That Never Ends',
        description: 'How Islamic artists discovered infinite tessellation',
        spatialComplexity: 4,
        archetype: MYTH_ARCHETYPES.ARTISTIC_BREAKTHROUGH,
        mathematicalTheme: MATHEMATICAL_THEMES.TESSELLATION,
        gradeAppropriate: ['4-5', '6-8'],
        moralLesson: 'Mathematical beauty reflects divine unity and infinite creativity',
        geometricElements: ['8-fold symmetry', 'infinite patterns', 'tessellation'],
        storyContent: 'In the gardens of Cordoba, a young artist discovered that certain shapes could fit together perfectly, creating patterns that went on forever without gap or overlap. These infinite tessellations became a way to represent the infinite nature of divine creation, covering mosque walls with mathematical prayers.',
        culturalContext: 'Islamic geometric art as spiritual practice and mathematical exploration',
        educationalFocus: 'Tessellation principles and the mathematics of infinite patterns'
      },
      {
        id: 'prehistoric_counting',
        periodId: 'prehistory',
        title: 'The First Counter',
        description: 'How early humans learned to count using natural patterns',
        spatialComplexity: 0,
        archetype: MYTH_ARCHETYPES.DISCOVERY,
        mathematicalTheme: MATHEMATICAL_THEMES.COUNTING,
        gradeAppropriate: ['K-1'],
        moralLesson: 'Paying attention to patterns helps us understand our world',
        geometricElements: ['dots', 'grouping', 'tally marks'],
        storyContent: 'Long before cities or writing, a young cave dweller noticed that animals traveled in groups. By marking dots on cave walls - one dot for each animal - they invented counting. This simple discovery became the foundation of all mathematics.',
        culturalContext: 'Prehistoric origins of mathematical thinking and record keeping',
        educationalFocus: 'One-to-one correspondence and the origins of counting'
      },
      {
        id: 'mesopotamian_wheel',
        periodId: 'mesopotamia',
        title: 'The Circle That Rolls',
        description: 'The invention of the wheel through understanding circles',
        spatialComplexity: 1,
        archetype: MYTH_ARCHETYPES.FIRST_TOOL,
        mathematicalTheme: MATHEMATICAL_THEMES.BASIC_SHAPES,
        gradeAppropriate: ['K-1', '2-3'],
        moralLesson: 'Understanding shapes can solve practical problems',
        geometricElements: ['circles', 'rotation', 'center point'],
        storyContent: 'A Mesopotamian potter noticed that round clay discs rolled smoothly while square ones bumped. By understanding the special properties of circles - how every point on the edge is the same distance from the center - they invented the wheel, changing transportation forever.',
        culturalContext: 'Mesopotamian technological innovation through geometric insight',
        educationalFocus: 'Properties of circles and center-radius relationships'
      }
    ];

    myths.forEach(myth => this.myths.set(myth.id, myth));

    // Populate myth-motif relationships
    this.mythMotifs.set('isis_geometry', [
      { motifId: 'circle', relevance: 'primary', usage: 'Sacred circles for protection' },
      { motifId: 'symmetrical_design', relevance: 'secondary', usage: 'Divine balance and harmony' }
    ]);
    
    this.mythMotifs.set('marduk_patterns', [
      { motifId: 'foundation_square', relevance: 'primary', usage: 'Grid-based city planning' },
      { motifId: 'cross_intersection', relevance: 'secondary', usage: 'Streets meeting at right angles' }
    ]);
    
    this.mythMotifs.set('thoth_measurement', [
      { motifId: 'measuring_tool', relevance: 'primary', usage: 'Sacred cubit as divine standard' },
      { motifId: 'triangle_stability', relevance: 'secondary', usage: 'Pyramid proportions' }
    ]);
    
    this.mythMotifs.set('islamic_infinity', [
      { motifId: 'repeating_pattern', relevance: 'primary', usage: 'Infinite tessellation' },
      { motifId: 'symmetrical_design', relevance: 'primary', usage: '8-fold rotational symmetry' }
    ]);
    
    this.mythMotifs.set('prehistoric_counting', [
      { motifId: 'repeating_pattern', relevance: 'primary', usage: 'Dots and tally marks' }
    ]);
    
    this.mythMotifs.set('mesopotamian_wheel', [
      { motifId: 'circle', relevance: 'primary', usage: 'Wheel as perfect circle' }
    ]);

    // Populate myth connections (related myths across cultures/periods)
    this.mythConnections.set('isis_geometry', [
      { relatedMythId: 'islamic_infinity', connectionType: 'geometric_evolution', description: 'Circle motif evolving to complex patterns' },
      { relatedMythId: 'mesopotamian_wheel', connectionType: 'shape_mastery', description: 'Understanding circular perfection' }
    ]);
    
    this.mythConnections.set('marduk_patterns', [
      { relatedMythId: 'thoth_measurement', connectionType: 'precision_development', description: 'From city grids to measurement standards' }
    ]);
    
    this.mythConnections.set('prehistoric_counting', [
      { relatedMythId: 'thoth_measurement', connectionType: 'mathematical_evolution', description: 'From counting to precise measurement' },
      { relatedMythId: 'marduk_patterns', connectionType: 'organizational_thinking', description: 'From counting to spatial organization' }
    ]);

    // Populate myth-material culture relationships
    this.mythMaterialCulture.set('isis_geometry', [
      { materialId: 5, relationship: 'inspiration', description: 'Pyramid geometry reflects divine circular perfection' }
    ]);
    
    this.mythMaterialCulture.set('marduk_patterns', [
      { materialId: 3, relationship: 'direct_connection', description: 'Cylinder seals show grid-like narrative organization' },
      { materialId: 4, relationship: 'architectural_embodiment', description: 'Ziggurat represents ordered geometric planning' }
    ]);
    
    this.mythMaterialCulture.set('thoth_measurement', [
      { materialId: 5, relationship: 'practical_application', description: 'Great Pyramid built using divine measurement standards' },
      { materialId: 6, relationship: 'artistic_system', description: 'Egyptian grid system implements sacred proportions' }
    ]);
    
    this.mythMaterialCulture.set('islamic_infinity', [
      { materialId: 7, relationship: 'artistic_achievement', description: 'Alhambra patterns embody infinite tessellation principles' }
    ]);
    
    this.mythMaterialCulture.set('prehistoric_counting', [
      { materialId: 1, relationship: 'early_evidence', description: 'Cave paintings show pattern recognition and counting' },
      { materialId: 2, relationship: 'counting_innovation', description: 'Ishango bone demonstrates early mathematical thinking' }
    ]);
    
    this.mythMaterialCulture.set('mesopotamian_wheel', [
      { materialId: 3, relationship: 'technological_context', description: 'Cylinder seal technology enabled by circular understanding' }
    ]);

    // Initialize motifs from taxonomy
    Object.values(UNIVERSAL_MOTIFS).forEach(motif => this.motifs.set(motif.id, motif));

    // Initialize narrative arcs
    Object.values(NARRATIVE_ARCS).forEach(arc => this.narrativeArcs.set(arc.id, arc));

    // Load comprehensive myth seed data for "lots more myths"
    this.loadComprehensiveMythData();

    // Populate narrative arc myth nodes (ordered sequences)
    this.arcMythNodes.set('counting_to_construction', [
      { mythId: 'prehistoric_counting', nodeOrder: 1, role: 'foundation', description: 'Beginning with basic counting' },
      { mythId: 'thoth_measurement', nodeOrder: 2, role: 'development', description: 'Evolving to standardized measurement' },
      { mythId: 'marduk_patterns', nodeOrder: 3, role: 'culmination', description: 'Applying measurement to city construction' }
    ]);
    
    this.arcMythNodes.set('symmetry_mastery', [
      { mythId: 'isis_geometry', nodeOrder: 1, role: 'foundation', description: 'Understanding basic circular symmetry' },
      { mythId: 'mesopotamian_wheel', nodeOrder: 2, role: 'application', description: 'Applying circular understanding practically' },
      { mythId: 'islamic_infinity', nodeOrder: 3, role: 'mastery', description: 'Achieving complex symmetrical patterns' }
    ]);
    
    this.arcMythNodes.set('measurement_precision', [
      { mythId: 'mesopotamian_wheel', nodeOrder: 1, role: 'foundation', description: 'Understanding basic circular measurement' },
      { mythId: 'thoth_measurement', nodeOrder: 2, role: 'systematization', description: 'Creating standard measurement systems' },
      { mythId: 'marduk_patterns', nodeOrder: 3, role: 'application', description: 'Using precision for architectural planning' }
    ]);
    
    this.arcMythNodes.set('circle_exploration', [
      { mythId: 'isis_geometry', nodeOrder: 1, role: 'spiritual_foundation', description: 'Sacred understanding of circular perfection' },
      { mythId: 'mesopotamian_wheel', nodeOrder: 2, role: 'practical_innovation', description: 'Technological application of circular properties' },
      { mythId: 'islamic_infinity', nodeOrder: 3, role: 'mathematical_mastery', description: 'Advanced geometric applications' }
    ]);
    
    this.arcMythNodes.set('pattern_evolution', [
      { mythId: 'prehistoric_counting', nodeOrder: 1, role: 'primitive_patterns', description: 'Simple dot and line patterns' },
      { mythId: 'marduk_patterns', nodeOrder: 2, role: 'organized_patterns', description: 'Systematic grid organization' },
      { mythId: 'islamic_infinity', nodeOrder: 3, role: 'complex_patterns', description: 'Infinite mathematical tessellation' }
    ]);

    console.log('📚 Initialized storage with comprehensive catalog:');
    console.log(`   • ${periods.length} cultural periods`);
    console.log(`   • ${scLevels.length} spatial complexity levels`);
    console.log(`   • ${patternQuestMaterials.length} material culture items`);
    console.log(`   • ${sampleLessons.length} sample lessons`);
    console.log(`   • ${myths.length} mythological stories`);
    console.log(`   • ${Object.keys(UNIVERSAL_MOTIFS).length} universal motifs`);
    console.log(`   • ${Object.keys(NARRATIVE_ARCS).length} narrative arcs`);
  }

  private loadComprehensiveMythData() {
    try {
      // Load comprehensive myths (expanding from 6 to 24+ total myths)
      COMPREHENSIVE_MYTHS.forEach(myth => {
        this.myths.set(myth.id, myth);
      });

      // Load myth-motif connections
      Object.entries(MYTH_MOTIF_CONNECTIONS).forEach(([mythId, motifIds]) => {
        this.mythMotifs.set(mythId, motifIds.map(motifId => ({ motifId, strength: 'strong' })));
      });

      // Load arc-myth node connections (ordered sequences)
      Object.entries(ARC_MYTH_NODE_CONNECTIONS).forEach(([arcId, nodes]) => {
        this.arcMythNodes.set(arcId, nodes);
      });

      // Load myth connections (related stories)
      Object.entries(MYTH_CONNECTION_DATA).forEach(([mythId, connections]) => {
        this.mythConnections.set(mythId, connections);
      });

      // Load myth-material culture connections
      Object.entries(MYTH_MATERIAL_CULTURE_CONNECTIONS).forEach(([mythId, materialIds]) => {
        this.mythMaterialCulture.set(mythId, materialIds.map(id => ({ materialCultureId: id, connectionType: 'illustrated_by' })));
      });

      console.log(`🎭 COMPREHENSIVE MYTHOLOGY LOADED: ${COMPREHENSIVE_MYTHS.length} additional myths across all cultures and spatial complexity levels`);
    } catch (error) {
      console.error('Error loading comprehensive myth data:', error);
    }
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
    try {
      let results = Array.from(this.myths.values());
      
      // Defensive filtering with null/undefined checks
      if (filters.periodId && typeof filters.periodId === 'string') {
        results = results.filter(myth => myth && myth.periodId === filters.periodId);
      }
      if (typeof filters.spatialComplexity === 'number') {
        results = results.filter(myth => myth && myth.spatialComplexity === filters.spatialComplexity);
      }
      if (filters.archetype && typeof filters.archetype === 'string') {
        results = results.filter(myth => myth && myth.archetype === filters.archetype);
      }
      if (filters.mathematicalTheme && typeof filters.mathematicalTheme === 'string') {
        results = results.filter(myth => myth && myth.mathematicalTheme === filters.mathematicalTheme);
      }
      if (filters.gradeLevel && typeof filters.gradeLevel === 'string') {
        results = results.filter(myth => 
          myth && myth.gradeAppropriate && Array.isArray(myth.gradeAppropriate) &&
          myth.gradeAppropriate.includes(filters.gradeLevel)
        );
      }
      
      return results || [];
    } catch (error) {
      console.error('Error filtering myths:', error);
      return [];
    }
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
    try {
      if (!mythId || typeof mythId !== 'string') {
        console.warn('Invalid mythId provided to getMythMotifs:', mythId);
        return [];
      }
      const motifs = this.mythMotifs.get(mythId);
      return Array.isArray(motifs) ? motifs : [];
    } catch (error) {
      console.error('Error getting myth motifs:', error);
      return [];
    }
  }

  // Narrative Arcs
  async getNarrativeArcs(): Promise<any[]> {
    try {
      return Array.from(this.narrativeArcs.values());
    } catch (error) {
      console.error('Error getting narrative arcs:', error);
      return [];
    }
  }

  async getNarrativeArcById(id: string): Promise<any | undefined> {
    try {
      if (!id || typeof id !== 'string') {
        return undefined;
      }
      return this.narrativeArcs.get(id);
    } catch (error) {
      console.error('Error getting narrative arc by id:', error);
      return undefined;
    }
  }

  async getArcMythNodes(arcId: string): Promise<any[]> {
    try {
      if (!arcId || typeof arcId !== 'string') {
        console.warn('Invalid arcId provided to getArcMythNodes:', arcId);
        return [];
      }
      const nodes = this.arcMythNodes.get(arcId);
      if (!Array.isArray(nodes)) {
        return [];
      }
      return nodes.sort((a, b) => {
        const orderA = typeof a.nodeOrder === 'number' ? a.nodeOrder : 0;
        const orderB = typeof b.nodeOrder === 'number' ? b.nodeOrder : 0;
        return orderA - orderB;
      });
    } catch (error) {
      console.error('Error getting arc myth nodes:', error);
      return [];
    }
  }

  // Myth Connections
  async getMythConnections(mythId: string): Promise<any[]> {
    try {
      if (!mythId || typeof mythId !== 'string') {
        console.warn('Invalid mythId provided to getMythConnections:', mythId);
        return [];
      }
      const connections = this.mythConnections.get(mythId);
      return Array.isArray(connections) ? connections : [];
    } catch (error) {
      console.error('Error getting myth connections:', error);
      return [];
    }
  }

  async getMythMaterialCulture(mythId: string): Promise<any[]> {
    try {
      if (!mythId || typeof mythId !== 'string') {
        console.warn('Invalid mythId provided to getMythMaterialCulture:', mythId);
        return [];
      }
      const materials = this.mythMaterialCulture.get(mythId);
      return Array.isArray(materials) ? materials : [];
    } catch (error) {
      console.error('Error getting myth material culture:', error);
      return [];
    }
  }

  // Spatial complexity
  async getSpatialComplexityLevels(): Promise<any[]> {
    return Array.from(this.spatialComplexity.values());
  }

  // Achievements
  async getAchievements(): Promise<any[]> {
    return Array.from(this.achievements.values());
  }

  // Progress Tracking Methods
  async saveStudentProgress(userId: number, progressData: any): Promise<any> {
    try {
      const existingProgress = this.studentProgress.get(userId);
      const updatedProgress = {
        ...existingProgress,
        ...progressData,
        userId,
        updatedAt: new Date().toISOString()
      };
      this.studentProgress.set(userId, updatedProgress);
      return updatedProgress;
    } catch (error) {
      console.error('Error saving student progress:', error);
      throw error;
    }
  }

  async getStudentProgress(userId: number): Promise<any> {
    try {
      const progress = this.studentProgress.get(userId);
      if (!progress) {
        // Create initial progress record
        const newProgress = {
          userId,
          totalXp: 0,
          currentLevel: 1,
          overallMastery: 0,
          erasCompleted: [],
          currentEraId: 'prehistory',
          eraProgressPercentage: {},
          totalTimeSpent: 0,
          lastActiveAt: new Date().toISOString(),
          streakDays: 0,
          createdAt: new Date().toISOString()
        };
        this.studentProgress.set(userId, newProgress);
        return newProgress;
      }
      return progress;
    } catch (error) {
      console.error('Error getting student progress:', error);
      return null;
    }
  }

  async updateSkillMastery(userId: number, skillName: string, masteryData: any): Promise<any> {
    try {
      const key = `${userId}_${skillName}`;
      const existingMastery = this.skillMastery.get(key) || [];
      const newMastery = {
        ...masteryData,
        userId,
        skillName,
        updatedAt: new Date().toISOString()
      };
      existingMastery.push(newMastery);
      this.skillMastery.set(key, existingMastery);
      return newMastery;
    } catch (error) {
      console.error('Error updating skill mastery:', error);
      throw error;
    }
  }

  async getSkillMastery(userId: number, skillName?: string): Promise<any[]> {
    try {
      if (skillName) {
        const key = `${userId}_${skillName}`;
        return this.skillMastery.get(key) || [];
      }
      
      // Get all skills for user
      const allSkills: any[] = [];
      for (const [key, value] of this.skillMastery.entries()) {
        if (key.startsWith(`${userId}_`)) {
          allSkills.push(...value);
        }
      }
      return allSkills;
    } catch (error) {
      console.error('Error getting skill mastery:', error);
      return [];
    }
  }

  async recordAssessment(assessment: any): Promise<any> {
    try {
      const userId = assessment.userId;
      const existingAssessments = this.assessments.get(userId) || [];
      const newAssessment = {
        ...assessment,
        id: this.assessmentId++,
        completedAt: new Date().toISOString()
      };
      existingAssessments.push(newAssessment);
      this.assessments.set(userId, existingAssessments);
      return newAssessment;
    } catch (error) {
      console.error('Error recording assessment:', error);
      throw error;
    }
  }

  async getAssessments(userId: number, filters?: { lessonId?: number; type?: string }): Promise<any[]> {
    try {
      let assessments = this.assessments.get(userId) || [];
      
      if (filters?.lessonId) {
        assessments = assessments.filter(a => a.lessonId === filters.lessonId);
      }
      if (filters?.type) {
        assessments = assessments.filter(a => a.assessmentType === filters.type);
      }
      
      return assessments;
    } catch (error) {
      console.error('Error getting assessments:', error);
      return [];
    }
  }

  async awardBadge(userId: number, badgeData: any): Promise<any> {
    try {
      const existingBadges = this.badgesEarned.get(userId) || [];
      
      // Check if badge already earned
      const alreadyEarned = existingBadges.find(b => b.badgeId === badgeData.badgeId);
      if (alreadyEarned) {
        return alreadyEarned;
      }
      
      const newBadge = {
        ...badgeData,
        id: this.badgeId++,
        userId,
        earnedAt: new Date().toISOString()
      };
      existingBadges.push(newBadge);
      this.badgesEarned.set(userId, existingBadges);
      return newBadge;
    } catch (error) {
      console.error('Error awarding badge:', error);
      throw error;
    }
  }

  async getBadgesEarned(userId: number): Promise<any[]> {
    try {
      return this.badgesEarned.get(userId) || [];
    } catch (error) {
      console.error('Error getting badges:', error);
      return [];
    }
  }

  async trackLearningInteraction(trajectory: any): Promise<any> {
    try {
      const userId = trajectory.userId;
      const existingTrajectory = this.learningTrajectory.get(userId) || [];
      const newInteraction = {
        ...trajectory,
        id: this.trajectoryId++,
        recordedAt: new Date().toISOString()
      };
      existingTrajectory.push(newInteraction);
      this.learningTrajectory.set(userId, existingTrajectory);
      return newInteraction;
    } catch (error) {
      console.error('Error tracking learning interaction:', error);
      throw error;
    }
  }

  async getStudentAnalytics(userId: number): Promise<any> {
    try {
      const progress = await this.getStudentProgress(userId);
      const badges = await this.getBadgesEarned(userId);
      const assessments = await this.getAssessments(userId);
      const skills = await this.getSkillMastery(userId);
      const trajectory = this.learningTrajectory.get(userId) || [];
      
      // Calculate analytics
      const totalAssessments = assessments.length;
      const averageScore = totalAssessments > 0 
        ? assessments.reduce((sum, a) => sum + (a.percentageScore || 0), 0) / totalAssessments 
        : 0;
      
      const skillsGrouped = skills.reduce((acc: any, skill: any) => {
        if (!acc[skill.skillCategory]) {
          acc[skill.skillCategory] = [];
        }
        acc[skill.skillCategory].push(skill);
        return acc;
      }, {});
      
      // Get recent activity patterns
      const recentTrajectory = trajectory.slice(-100); // last 100 interactions
      const engagementLevels = recentTrajectory.reduce((acc: any, t: any) => {
        const level = t.engagementLevel || 'unknown';
        acc[level] = (acc[level] || 0) + 1;
        return acc;
      }, {});
      
      return {
        userId,
        progress,
        badges: {
          total: badges.length,
          byCategory: badges.reduce((acc: any, b: any) => {
            acc[b.badgeCategory] = (acc[b.badgeCategory] || 0) + 1;
            return acc;
          }, {}),
          recent: badges.slice(-5)
        },
        assessments: {
          total: totalAssessments,
          averageScore,
          byType: assessments.reduce((acc: any, a: any) => {
            if (!acc[a.assessmentType]) {
              acc[a.assessmentType] = { count: 0, totalScore: 0 };
            }
            acc[a.assessmentType].count++;
            acc[a.assessmentType].totalScore += a.percentageScore || 0;
            return acc;
          }, {})
        },
        skills: {
          total: skills.length,
          byCategory: skillsGrouped,
          averageMastery: skills.length > 0 
            ? skills.reduce((sum, s) => sum + (s.masteryLevel || 0), 0) / skills.length 
            : 0
        },
        engagement: {
          totalInteractions: trajectory.length,
          engagementLevels,
          recentActivity: recentTrajectory.length
        },
        lastUpdated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error getting student analytics:', error);
      return null;
    }
  }
}

export const storage = new MemStorage();

// Import and run population script
import('./populate-storage.js').catch(console.error);
