import { db } from './db';
import { 
  spatialComplexityLevels, 
  culturalPeriods, 
  myths, 
  materialCulture,
  lessonComponents,
  spatialComplexityAchievements
} from '../shared/schema';

export async function seedDatabase() {
  console.log('🌱 Seeding database with spatial complexity framework...');

  // ===== SPATIAL COMPLEXITY LEVELS - THE UNIFIED BACKBONE =====
  await db.insert(spatialComplexityLevels).values([
    {
      level: 0,
      name: "Perceptual Pattern",
      description: "Recognizing visual patterns and spatial relationships through direct observation",
      mathematicalConcepts: [
        "Same/different recognition",
        "Pattern repetition",
        "Basic symmetry awareness",
        "Size comparison"
      ],
      cognitiveSkills: [
        "Visual discrimination",
        "Pattern recognition", 
        "Spatial orientation",
        "Figure-ground perception"
      ],
      proofReadiness: "Foundation for logical reasoning through visual evidence",
      artisticTechniques: [
        "Observational drawing",
        "Tracing and copying",
        "Basic shape recognition",
        "Color matching"
      ],
      visualElements: [
        "Lines, dots, basic shapes",
        "Light and dark contrast",
        "Primary colors",
        "Simple textures"
      ],
      aestheticPrinciples: [
        "Visual balance",
        "Repetition and rhythm",
        "Simple harmony",
        "Focus and attention"
      ],
      culturalManifestations: [
        "Cave paintings with hand stencils",
        "Simple pottery patterns",
        "Body decoration",
        "Natural object arrangements"
      ],
      prerequisiteLevels: [],
      nextLevelUnlocks: [1],
      masteryIndicators: [
        "Can identify and create simple patterns",
        "Recognizes bilateral symmetry in nature and art",
        "Can replicate basic shapes and forms",
        "Shows awareness of visual balance"
      ]
    },
    {
      level: 1,
      name: "Symbolic Units",
      description: "Understanding discrete elements and their spatial relationships",
      mathematicalConcepts: [
        "Geometric shapes as units",
        "Counting and number",
        "Basic measurement",
        "Angle awareness"
      ],
      cognitiveSkills: [
        "Abstraction from concrete to symbolic",
        "Part-whole relationships",
        "Spatial measurement",
        "Rotational thinking"
      ],
      proofReadiness: "Using concrete manipulatives to demonstrate mathematical relationships",
      artisticTechniques: [
        "Geometric composition",
        "Basic perspective awareness",
        "Proportional drawing",
        "Symbol creation"
      ],
      visualElements: [
        "Geometric forms",
        "Symbolic representation",
        "Simple perspective",
        "Proportional relationships"
      ],
      aestheticPrinciples: [
        "Geometric harmony",
        "Proportional beauty",
        "Symbolic meaning",
        "Structural balance"
      ],
      culturalManifestations: [
        "Egyptian hieroglyphs and pyramids",
        "Mesopotamian cylinder seals",
        "Early architectural forms",
        "Religious symbols and icons"
      ],
      prerequisiteLevels: [0],
      nextLevelUnlocks: [2],
      masteryIndicators: [
        "Can decompose complex shapes into basic geometric units",
        "Uses measurement tools effectively",
        "Creates symbols to represent mathematical ideas",
        "Shows understanding of angular relationships"
      ]
    },
    {
      level: 2,
      name: "Constructed Structure",
      description: "Building complex forms through systematic combination of elements",
      mathematicalConcepts: [
        "Geometric construction",
        "Area and perimeter",
        "Coordinate systems",
        "Function relationships"
      ],
      cognitiveSkills: [
        "Systematic construction",
        "Planning and sequencing",
        "Spatial visualization",
        "Logical reasoning"
      ],
      proofReadiness: "Using construction to demonstrate geometric theorems",
      artisticTechniques: [
        "Technical drawing",
        "Architectural rendering",
        "Systematic shading",
        "Perspective construction"
      ],
      visualElements: [
        "Complex geometric forms",
        "Architectural elements",
        "Technical illustrations",
        "Spatial depth"
      ],
      aestheticPrinciples: [
        "Structural integrity",
        "Functional beauty",
        "Technical precision",
        "Systematic order"
      ],
      culturalManifestations: [
        "Islamic geometric patterns",
        "Gothic cathedral design",
        "Chinese garden layouts",
        "Renaissance architectural drawings"
      ],
      prerequisiteLevels: [1],
      nextLevelUnlocks: [3],
      masteryIndicators: [
        "Can construct complex geometric figures using compass and straightedge",
        "Demonstrates understanding of area and perimeter relationships",
        "Creates technical drawings with accurate proportions",
        "Shows systematic approach to problem-solving"
      ]
    },
    {
      level: 3,
      name: "Transformational Space", 
      description: "Understanding how forms change through movement and transformation",
      mathematicalConcepts: [
        "Geometric transformations",
        "Similarity and congruence",
        "Vector operations",
        "Dynamic relationships"
      ],
      cognitiveSkills: [
        "Mental rotation",
        "Transformation visualization",
        "Dynamic thinking",
        "Invariant recognition"
      ],
      proofReadiness: "Using transformations to prove geometric relationships",
      artisticTechniques: [
        "Animation principles",
        "Dynamic composition",
        "Movement studies",
        "Transformation art"
      ],
      visualElements: [
        "Moving forms",
        "Transformation sequences",
        "Dynamic balance",
        "Kinetic patterns"
      ],
      aestheticPrinciples: [
        "Movement and flow",
        "Dynamic tension",
        "Temporal rhythm",
        "Transformation beauty"
      ],
      culturalManifestations: [
        "Op art and kinetic sculpture",
        "Islamic muqarnas",
        "Japanese origami",
        "Native American transformation stories in art"
      ],
      prerequisiteLevels: [2],
      nextLevelUnlocks: [4],
      masteryIndicators: [
        "Can predict and execute geometric transformations",
        "Recognizes invariant properties under transformation",
        "Creates art that shows movement and change",
        "Uses transformation to solve spatial problems"
      ]
    },
    {
      level: 4,
      name: "Multi-System Synthesis",
      description: "Integrating multiple spatial systems and perspectives",
      mathematicalConcepts: [
        "Non-Euclidean geometry", 
        "Topology",
        "Systems thinking",
        "Multi-dimensional analysis"
      ],
      cognitiveSkills: [
        "Systems integration",
        "Multiple perspective taking",
        "Abstract reasoning",
        "Synthesis thinking"
      ],
      proofReadiness: "Constructing proofs that bridge multiple mathematical systems",
      artisticTechniques: [
        "Mixed media integration",
        "Conceptual art",
        "Installation design",
        "Cross-cultural synthesis"
      ],
      visualElements: [
        "Multi-layered compositions",
        "Conceptual representations",
        "System visualizations",
        "Abstract forms"
      ],
      aestheticPrinciples: [
        "Conceptual coherence",
        "System harmony",
        "Integrated complexity",
        "Transcendent unity"
      ],
      culturalManifestations: [
        "Contemporary digital art",
        "Cross-cultural architectural fusion",
        "Scientific visualization",
        "Global art movements"
      ],
      prerequisiteLevels: [3],
      nextLevelUnlocks: [5],
      masteryIndicators: [
        "Can work fluidly across multiple geometric systems",
        "Synthesizes mathematical and artistic approaches",
        "Creates work that demonstrates systems thinking",
        "Shows deep understanding of spatial relationships"
      ]
    },
    {
      level: 5,
      name: "Proof & Optimization",
      description: "Creating rigorous arguments and optimal solutions through spatial reasoning",
      mathematicalConcepts: [
        "Formal geometric proofs",
        "Optimization theory",
        "Mathematical beauty",
        "Research methodology"
      ],
      cognitiveSkills: [
        "Formal reasoning",
        "Optimization thinking",
        "Research design",
        "Creative problem-solving"
      ],
      proofReadiness: "Full capacity for formal mathematical proof and original research",
      artisticTechniques: [
        "Original artistic research",
        "Innovative techniques",
        "Critical analysis",
        "Aesthetic theory"
      ],
      visualElements: [
        "Original visual languages",
        "Innovative forms",
        "Research documentation",
        "Theoretical representations"
      ],
      aestheticPrinciples: [
        "Mathematical beauty",
        "Optimal solutions",
        "Original expression",
        "Theoretical coherence"
      ],
      culturalManifestations: [
        "Contemporary mathematical art",
        "Computational design",
        "Scientific research visualization",
        "Cutting-edge architecture"
      ],
      prerequisiteLevels: [4],
      nextLevelUnlocks: [],
      masteryIndicators: [
        "Can construct original mathematical proofs",
        "Creates innovative artistic solutions to spatial problems",
        "Demonstrates deep aesthetic and mathematical understanding",
        "Capable of independent research and discovery"
      ]
    }
  ]);

  // ===== CULTURAL PERIODS =====
  await db.insert(culturalPeriods).values([
    {
      id: 'mesopotamia',
      name: 'Ancient Mesopotamia',
      description: 'The cradle of civilization where writing, cities, and mathematical thinking first emerged',
      timeRange: '3500-539 BCE',
      location: 'Modern-day Iraq, between Tigris and Euphrates rivers',
      colorPalette: {
        primary: '#8B4513',    // earth brown
        secondary: '#DAA520',  // gold
        accent: '#CD853F',     // peru
        background: '#F5DEB3'  // wheat
      },
      visualStyle: 'Geometric patterns, cuneiform writing, stepped architecture',
      culturalAesthetic: 'Monumentality, divine order, mathematical precision in architecture and astronomy',
      spatialComplexityMin: 0,
      spatialComplexityMax: 2,
      backgroundMusic: '/audio/mesopotamian-ambient.mp3',
      ambientSounds: ['/audio/temple-bells.mp3', '/audio/river-flow.mp3'],
      primaryImages: [
        '/images/ziggurat-ur.jpg',
        '/images/cuneiform-tablet.jpg', 
        '/images/mesopotamian-map.jpg'
      ],
      sortOrder: 1,
      isActive: true
    },
    {
      id: 'ancient_egypt',
      name: 'Ancient Egypt',
      description: 'Land of pyramids and pharaohs where geometry served divine purposes',
      timeRange: '3100-30 BCE',
      location: 'Nile River Valley, Northeast Africa',
      colorPalette: {
        primary: '#FFD700',    // gold
        secondary: '#4169E1',  // royal blue
        accent: '#DC143C',     // crimson
        background: '#F0E68C'  // khaki
      },
      visualStyle: 'Hieroglyphic art, massive stone architecture, perfect proportions',
      culturalAesthetic: 'Divine geometry, eternal order, mathematical precision in service of the afterlife',
      spatialComplexityMin: 1,
      spatialComplexityMax: 3,
      backgroundMusic: '/audio/egyptian-ambient.mp3',
      ambientSounds: ['/audio/desert-wind.mp3', '/audio/temple-chants.mp3'],
      primaryImages: [
        '/images/great-pyramid.jpg',
        '/images/hieroglyphic-wall.jpg',
        '/images/nile-valley.jpg'
      ],
      sortOrder: 2,
      isActive: true
    },
    {
      id: 'islamic_golden_age',
      name: 'Islamic Golden Age',
      description: 'Era of mathematical innovation and geometric artistic perfection',
      timeRange: '8th-13th centuries CE',
      location: 'From Spain to Central Asia',
      colorPalette: {
        primary: '#006400',    // dark green
        secondary: '#FF6347',  // tomato
        accent: '#FFD700',     // gold
        background: '#F5F5DC'  // beige
      },
      visualStyle: 'Intricate geometric patterns, calligraphy, architectural innovation',
      culturalAesthetic: 'Mathematical perfection, infinite patterns, divine geometry through human intellect',
      spatialComplexityMin: 2,
      spatialComplexityMax: 4,
      backgroundMusic: '/audio/islamic-ambient.mp3',
      ambientSounds: ['/audio/fountain.mp3', '/audio/call-to-prayer.mp3'],
      primaryImages: [
        '/images/alhambra-tiles.jpg',
        '/images/islamic-geometry.jpg',
        '/images/cordoba-mosque.jpg'
      ],
      sortOrder: 3,
      isActive: true
    }
  ]);

  console.log('✅ Database seeded successfully!');
  console.log('🎯 Spatial Complexity levels created: SC0 through SC5');
  console.log('🏛️ Cultural periods established with unified math+art framework');
}

// Run this if file is executed directly
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase().catch(console.error);
}