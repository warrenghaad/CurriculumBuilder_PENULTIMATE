import { db } from './db';
import { spatialComplexityAchievements } from '../shared/schema';

export async function createSpatialComplexityAchievements() {
  console.log('🏆 Creating Spatial Complexity Achievements...');

  const achievements = [
    // SC0 Achievements - Perceptual Pattern
    {
      id: 'pattern_spotter',
      name: 'Pattern Spotter',
      symbol: '👁️',
      description: 'Recognizes and identifies basic patterns in nature and art',
      spatialComplexityLevel: 0,
      mathematicalComponent: 'Pattern recognition and classification',
      artisticComponent: 'Visual discrimination and observation skills',
      unifiedMastery: 'Can find patterns everywhere and use them as building blocks for both counting and artistic creation',
      culturalExamples: [
        'Cave artists recognizing animal markings',
        'Aboriginal dot paintings representing landscapes',
        'African textile patterns inspired by nature',
        'Native American pottery with natural motifs'
      ],
      masteryDemonstration: [
        'Identify 5 different types of patterns in nature images',
        'Create art using 3 different pattern types',
        'Explain how patterns help in counting and organizing'
      ],
      prerequisiteAchievements: [],
      unlocksAchievements: ['mark_maker', 'symmetry_seeker'],
      enablesActivities: ['advanced pattern activities', 'pattern-based counting games']
    },
    {
      id: 'mark_maker',
      name: 'First Mark Maker',
      symbol: '✋',
      description: 'Creates intentional marks and understands them as both mathematical elements and artistic expression',
      spatialComplexityLevel: 0,
      mathematicalComponent: 'Understanding dots and lines as geometric primitives',
      artisticComponent: 'Mark-making and gestural expression in art',
      unifiedMastery: 'Recognizes that basic marks (dots, lines) are the foundation for both mathematical notation and artistic creation',
      culturalExamples: [
        'Prehistoric cave hand stencils',
        'Aboriginal dot painting traditions',
        'Chinese calligraphy brushstrokes',
        'Mesopotamian cuneiform marks'
      ],
      masteryDemonstration: [
        'Create meaningful art using only dots and lines',
        'Use marks for counting and mathematical notation',
        'Explain the difference between accidental and intentional marks'
      ],
      prerequisiteAchievements: ['pattern_spotter'],
      unlocksAchievements: ['tally_master', 'symmetry_seeker'],
      enablesActivities: ['cave art projects', 'early writing systems', 'mathematical notation']
    },
    {
      id: 'symmetry_seeker',
      name: 'Symmetry Seeker',
      symbol: '🦋',
      description: 'Discovers and creates bilateral symmetry in both mathematical and artistic contexts',
      spatialComplexityLevel: 0,
      mathematicalComponent: 'Understanding reflection and matching as mathematical concepts',
      artisticComponent: 'Creating balanced compositions using symmetry',
      unifiedMastery: 'Uses symmetry as both a mathematical tool for understanding equality and an artistic principle for creating beauty',
      culturalExamples: [
        'Butterfly wing patterns in nature art',
        'Islamic geometric prayer rugs',
        'Mandala traditions across cultures',
        'Architectural symmetry in sacred buildings'
      ],
      masteryDemonstration: [
        'Identify lines of symmetry in art and nature',
        'Create symmetric art that demonstrates mathematical understanding',
        'Explain why symmetry appears in both math and art'
      ],
      prerequisiteAchievements: ['pattern_spotter'],
      unlocksAchievements: ['shape_builder', 'balance_master'],
      enablesActivities: ['symmetry art projects', 'reflection mathematics', 'balanced design']
    },

    // SC1 Achievements - Symbolic Units
    {
      id: 'tally_master',
      name: 'Tally Master',
      symbol: '📊',
      description: 'Masters tally marks as both counting tools and artistic elements',
      spatialComplexityLevel: 1,
      mathematicalComponent: 'One-to-one correspondence and grouping systems',
      artisticComponent: 'Linear patterns and rhythmic visual arrangements',
      unifiedMastery: 'Creates tally systems that are both mathematically accurate and visually beautiful',
      culturalExamples: [
        'Ishango bone counting systems',
        'Inca quipu record keeping',
        'Prison cell tallies becoming art',
        'Aboriginal message sticks'
      ],
      masteryDemonstration: [
        'Count large quantities accurately using tally marks',
        'Create tally art that tells mathematical stories',
        'Design counting systems for practical problems'
      ],
      prerequisiteAchievements: ['mark_maker'],
      unlocksAchievements: ['shape_builder', 'measurement_pioneer'],
      enablesActivities: ['data collection projects', 'counting games', 'record keeping systems']
    },
    {
      id: 'shape_builder',
      name: 'Shape Builder',
      symbol: '🔷',
      description: 'Understands geometric shapes as both mathematical units and artistic elements',
      spatialComplexityLevel: 1,
      mathematicalComponent: 'Recognition and properties of basic geometric shapes',
      artisticComponent: 'Composition and design using geometric forms',
      unifiedMastery: 'Uses shapes as building blocks for both mathematical problem-solving and artistic creation',
      culturalExamples: [
        'Egyptian pyramid construction',
        'Islamic geometric tile patterns',
        'Mondrian geometric paintings',
        'Native American geometric beadwork'
      ],
      masteryDemonstration: [
        'Identify and describe properties of basic shapes',
        'Create complex art using simple geometric shapes',
        'Solve spatial problems using shape knowledge'
      ],
      prerequisiteAchievements: ['symmetry_seeker', 'tally_master'],
      unlocksAchievements: ['constructor', 'angle_explorer'],
      enablesActivities: ['geometric art projects', 'shape puzzles', 'architectural design']
    },

    // SC2 Achievements - Constructed Structure  
    {
      id: 'constructor',
      name: 'Sacred Constructor',
      symbol: '🏗️',
      description: 'Builds complex forms systematically using mathematical principles and artistic vision',
      spatialComplexityLevel: 2,
      mathematicalComponent: 'Geometric construction and systematic building',
      artisticComponent: 'Architectural design and structural aesthetics',
      unifiedMastery: 'Creates constructions that are both mathematically sound and artistically compelling',
      culturalExamples: [
        'Mesopotamian ziggurat architecture',
        'Gothic cathedral construction',
        'Chinese pagoda design',
        'Mayan pyramid engineering'
      ],
      masteryDemonstration: [
        'Construct complex geometric figures using tools',
        'Design buildings that are both functional and beautiful',
        'Explain how mathematical principles ensure structural integrity'
      ],
      prerequisiteAchievements: ['shape_builder'],
      unlocksAchievements: ['transformer', 'proportion_master'],
      enablesActivities: ['architectural projects', 'engineering challenges', 'construction games']
    },
    {
      id: 'measurement_pioneer',
      name: 'Measurement Pioneer',
      symbol: '📏',
      description: 'Masters measurement systems that serve both practical mathematics and artistic proportion',
      spatialComplexityLevel: 2,
      mathematicalComponent: 'Standard units, area, perimeter, and proportional relationships',
      artisticComponent: 'Proportion, scale, and harmonious measurements in art',
      unifiedMastery: 'Uses measurement for both precise mathematical calculation and aesthetically pleasing artistic proportion',
      culturalExamples: [
        'Egyptian cubit measurement in pyramids',
        'Greek golden ratio in architecture',
        'Japanese tatami mat proportions',
        'Renaissance perspective measurement'
      ],
      masteryDemonstration: [
        'Measure accurately using standard and non-standard units',
        'Create art with intentional proportional relationships',
        'Solve real-world problems requiring measurement'
      ],
      prerequisiteAchievements: ['tally_master'],
      unlocksAchievements: ['constructor', 'proportion_master'],
      enablesActivities: ['measurement challenges', 'scale model building', 'proportional art']
    }
  ];

  await db.insert(spatialComplexityAchievements).values(achievements);
  
  console.log('✅ Spatial Complexity Achievements created!');
  console.log(`🏆 Created ${achievements.length} achievements spanning SC0-SC2`);
}

// Run this if file is executed directly
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (import.meta.url === `file://${process.argv[1]}`) {
  createSpatialComplexityAchievements().catch(console.error);
}