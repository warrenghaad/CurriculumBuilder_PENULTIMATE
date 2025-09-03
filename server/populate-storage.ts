import { storage } from './storage';

// ===== POPULATE STORAGE WITH ALL CATALOGUED CONTENT =====

export async function populateStorageWithCatalog() {
  console.log('🗂️ POPULATING STORAGE WITH COMPREHENSIVE CATALOG...');

  // Add material culture from Pattern Quest curriculum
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
      periodId: 'prehistory',
      name: 'Hand Stencils',
      type: 'identity_art',
      description: 'Hand prints on cave walls',
      significance: 'Personal identity markers using bilateral symmetry',
      primaryImageUrl: '/images/hand-stencils.jpg',
      geometricFeatures: ['bilateral symmetry', 'repetition'],
      spatialComplexity: 0,
      mathematicalConcepts: ['symmetry', 'reflection'],
      creationPurpose: 'Identity marking and artistic expression',
      socialSignificance: 'Personal and group identity',
      craftingTechniques: ['stenciling', 'pigment blowing']
    },

    // MESOPOTAMIAN ERA
    {
      id: 4,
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
      id: 5,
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
      id: 6,
      periodId: 'mesopotamia',
      name: 'Cuneiform Writing System',
      type: 'writing_system',
      description: 'Wedge-shaped symbols in systematic arrangements',
      significance: 'First written language using geometric symbols',
      primaryImageUrl: '/images/cuneiform-tablet.jpg',
      geometricFeatures: ['wedge shapes', 'grid arrangements', 'symbolic patterns'],
      spatialComplexity: 2,
      mathematicalConcepts: ['symbol systems', 'grid organization', 'pattern encoding'],
      creationPurpose: 'Communication and record keeping',
      socialSignificance: 'Legal, commercial, and literary records',
      craftingTechniques: ['clay tablet preparation', 'stylus marking']
    },

    // EGYPTIAN ERA  
    {
      id: 7,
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
      id: 8,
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

    // ISLAMIC GOLDEN AGE
    {
      id: 9,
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

  // Add mythological objects
  const mythologicalObjects = [
    {
      id: 10,
      periodId: 'ancient_egypt',
      name: 'Ankh of Isis',
      type: 'mythological_object',
      description: 'Cross with loop symbolizing eternal life',
      significance: 'Sacred symbol combining circle and cross geometry',
      primaryImageUrl: '/images/ankh.jpg',
      geometricFeatures: ['circular loop', 'cross intersection'],
      spatialComplexity: 1,
      mathematicalConcepts: ['intersection', 'circular geometry'],
      creationPurpose: 'Divine symbol of life',
      socialSignificance: 'Religious symbol and protective amulet',
      craftingTechniques: ['metalwork', 'sacred craftsmanship']
    },
    {
      id: 11,
      periodId: 'mesopotamia',
      name: 'Thunderbolt of Zeus',
      type: 'mythological_object', 
      description: 'Zigzag lightning bolt of divine power',
      significance: 'Angular geometry representing divine energy',
      primaryImageUrl: '/images/zeus-thunderbolt.jpg',
      geometricFeatures: ['zigzag patterns', 'angular geometry'],
      spatialComplexity: 1,
      mathematicalConcepts: ['angular measurement', 'zigzag patterns'],
      creationPurpose: 'Divine weapon of Zeus',
      socialSignificance: 'Symbol of divine power and authority',
      craftingTechniques: ['metalwork', 'angular construction']
    }
  ];

  // Populate all materials
  const allMaterials = [...patternQuestMaterials, ...mythologicalObjects];
  allMaterials.forEach(material => {
    storage['materialCulture'].set(material.id, material);
  });

  // Add sample lessons from Pattern Quest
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
      gradeLevel: '2',
      isActive: true,
      spatialThinkingChallenges: ['Analyze river intersection patterns'],
      artisticCreationTasks: ['Draw river maps with geometric accuracy'],
      mathematicalAnalysisTasks: ['Measure angles and flow patterns'],
      spatialComplexityDemonstration: 'Student can analyze and recreate river system geometry',
      crossDisciplinaryConnections: ['Math: Geometric analysis', 'Art: Map making', 'Geography: River systems'],
      openingHook: 'How did two rivers create the first great civilization?',
      culturalImmersion: { period: 'Ancient Mesopotamia', setting: 'Between the rivers' },
      problemScenario: 'You are a Mesopotamian architect planning the first city'
    }
  ];

  sampleLessons.forEach(lesson => {
    storage['lessons'].set(lesson.id, lesson);
  });

  console.log('✅ STORAGE POPULATED!');
  console.log(`📚 Added ${allMaterials.length} material culture items`);
  console.log(`🎓 Added ${sampleLessons.length} sample lessons`);
  
  return {
    materialsAdded: allMaterials.length,
    lessonsAdded: sampleLessons.length
  };
}

// Auto-run on import
populateStorageWithCatalog().catch(console.error);