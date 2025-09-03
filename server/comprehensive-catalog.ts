import { db } from './db';
import { 
  materialCulture,
  myths,
  lessonComponents,
  spatialComplexityAchievements,
  culturalPeriods,
  userQuests,
  questTypes
} from '../shared/schema';

export async function createComprehensiveCatalog() {
  console.log('📚 CREATING COMPREHENSIVE CATALOG FROM ALL ATTACHED DOCUMENTS...');

  // ===== EXTRACTING FROM PATTERN QUEST CURRICULUM =====
  const patternQuestLessons = [
    // Based on the 108-lesson curriculum document
    
    // KINDERGARTEN - Cave Artist Apprentices
    {
      grade: 'K-1',
      character: 'Cave Artist Apprentice',
      lessons: [
        {
          title: 'Finding Patterns in Nature',
          patterns: ['dots', 'spots', 'stripes'],
          culturalContext: 'Animal markings in cave art',
          materialCulture: ['Cave paintings', 'Hand stencils', 'Animal observation'],
          spatialComplexity: 0,
          week: 1
        },
        {
          title: 'Making Our First Marks', 
          patterns: ['finger dots', 'lines', 'hand prints'],
          culturalContext: 'Prehistoric mark-making',
          materialCulture: ['Earth pigments', 'Cave walls', 'First artistic tools'],
          spatialComplexity: 0,
          week: 1
        },
        {
          title: 'Cave Art Gallery Walk',
          patterns: ['cave painting compositions'],
          culturalContext: 'Virtual tours of Lascaux and Altamira',
          materialCulture: ['Lascaux cave paintings', 'Altamira bison', 'Prehistoric art sites'],
          spatialComplexity: 0,
          week: 1
        },
        {
          title: 'The Magic of Tally Marks',
          patterns: ['tally sequences', 'bundle groupings'],
          culturalContext: 'Ishango bone counting',
          materialCulture: ['Ishango bone', 'Counting sticks', 'Prehistoric tools'],
          spatialComplexity: 0,
          week: 2
        },
        {
          title: 'Counting Mammoths',
          patterns: ['one-to-one correspondence', 'animal counting'],
          culturalContext: 'Cave paintings as record keeping',
          materialCulture: ['Mammoth cave paintings', 'Hunting records', 'Animal tallies'],
          spatialComplexity: 0,
          week: 2
        },
        {
          title: 'Hand Stencil Art',
          patterns: ['bilateral symmetry', 'hand patterns'],
          culturalContext: 'Identity marking in caves',
          materialCulture: ['Hand stencil galleries', 'Cueva de las Manos', 'Personal marks'],
          spatialComplexity: 0,
          week: 3
        },
        {
          title: 'Triangle Discoveries',
          patterns: ['triangular shapes', 'mountain triangles'],
          culturalContext: 'Landscape geometry',
          materialCulture: ['Mountain formations', 'Triangular tools', 'Sharp implements'],
          spatialComplexity: 1,
          week: 10
        }
      ]
    },

    // GRADE 1 - Stone Age Geometrists  
    {
      grade: '1',
      character: 'Stone Age Geometrist',
      lessons: [
        {
          title: 'Sharp Triangle Tools',
          patterns: ['triangular geometry', 'symmetrical tools'],
          culturalContext: 'Arrowhead construction',
          materialCulture: ['Stone arrowheads', 'Knapping tools', 'Geometric precision'],
          spatialComplexity: 1,
          week: 1
        },
        {
          title: 'Stone Circles',
          patterns: ['circular arrangements', 'megalithic structures'],
          culturalContext: 'Stonehenge and stone circles',
          materialCulture: ['Stonehenge', 'Stone circles', 'Astronomical alignments'],
          spatialComplexity: 1,
          week: 5
        }
      ]
    },

    // GRADE 2 - Mesopotamian Architects
    {
      grade: '2',
      character: 'Mesopotamian Architect',
      lessons: [
        {
          title: 'Two River Patterns',
          patterns: ['river geometry', 'flow patterns'],
          culturalContext: 'Tigris and Euphrates civilization',
          materialCulture: ['River maps', 'Irrigation channels', 'Water management'],
          spatialComplexity: 2,
          week: 1
        },
        {
          title: 'Ziggurat Foundations',
          patterns: ['stepped structures', 'pyramidal geometry'],
          culturalContext: 'Temple architecture',
          materialCulture: ['Ziggurat of Ur', 'Step pyramids', 'Sacred architecture'],
          spatialComplexity: 2,
          week: 3
        },
        {
          title: 'Cuneiform Patterns',
          patterns: ['wedge shapes', 'writing systems'],
          culturalContext: 'First writing system',
          materialCulture: ['Clay tablets', 'Cuneiform script', 'Writing tools'],
          spatialComplexity: 2,
          week: 5
        }
      ]
    }
  ];

  // ===== COMPREHENSIVE MATHEMATICAL PATTERNS FROM SECOND DOCUMENT =====
  const mathematicalPatterns = [
    {
      name: 'Bilateral Symmetry',
      period: 'Prehistoric (40,000+ BCE)',
      mathConcept: 'Reflection Symmetry',
      description: 'Mirror reflection across axis where f(-x) = f(x)',
      materialCulture: ['Pottery decoration', 'textiles', 'architecture facades'],
      culturalSignificance: 'Universal beauty standard; represents balance',
      stemApplications: ['Biology', 'architecture', 'robotics design'],
      spatialComplexity: 0
    },
    {
      name: 'Radial Symmetry', 
      period: 'Ancient (3000+ BCE)',
      mathConcept: 'Rotational Symmetry',
      description: 'Rotation around central point at regular angular intervals',
      materialCulture: ['Mandalas', 'shields', 'pottery', 'currency design'],
      culturalSignificance: 'Spiritual significance; completeness, unity, divine order',
      stemApplications: ['Astronomy', 'crystallography', 'biology'],
      spatialComplexity: 1
    },
    {
      name: 'Fibonacci Spiral',
      period: 'Classical (500 BCE)',
      mathConcept: 'Recursive Number Sequences',
      description: 'Sequence: 1,1,2,3,5,8,13... where each number is sum of two preceding',
      materialCulture: ['Architecture (Parthenon)', 'art composition', 'product design'],
      culturalSignificance: 'Perceived as naturally beautiful; divine proportion',
      stemApplications: ['Computer algorithms', 'population models', 'stock analysis'],
      spatialComplexity: 3
    },
    {
      name: 'Islamic Geometric Patterns',
      period: 'Islamic Golden Age (800-1400 CE)', 
      mathConcept: 'Circle Division & Symmetry Groups',
      description: 'Complex symmetry groups with n-fold rotational symmetry',
      materialCulture: ['Architectural decoration', 'woodwork', 'metalwork', 'book design'],
      culturalSignificance: 'Islamic unity and complexity; mathematical exploration of divine',
      stemApplications: ['Crystallography', 'architectural engineering', 'computer graphics'],
      spatialComplexity: 4
    },
    {
      name: 'Gothic Rose Windows',
      period: 'Gothic Period (1100-1400 CE)',
      mathConcept: 'Circle Geometry & Division',
      description: 'Division of circle into equal sectors with internal constructions',
      materialCulture: ['Cathedral windows', 'stone tracery', 'illuminated manuscripts'],
      culturalSignificance: 'Christian symbolism; divine light and order',
      stemApplications: ['Structural engineering', 'optics', 'acoustics'],
      spatialComplexity: 3
    }
  ];

  // ===== HISTORICAL PROGRESSION FROM FRAMEWORK DOCUMENT =====
  const historicalProgression = [
    {
      era: 'Prehistory (40,000+ BCE)',
      corePatterns: ['Dots', 'lines', 'zigzags', 'hand stencils'],
      problemSolvingMoments: [
        '"How do we count mammoths?" → Tally marks on bones',
        '"How do we remember the moon?" → 29 notches = lunar cycle', 
        '"How do we make our mark?" → Hand stencils = identity patterns'
      ],
      characterArchetype: 'Cave Artist',
      power: 'Pattern Sight - can see hidden patterns in nature',
      badges: ['Bone Counter', 'Moon Tracker', 'Hand Marker'],
      spatialComplexityRange: [0, 1]
    },
    {
      era: 'Ancient Civilizations (3000-500 BCE)',
      corePatterns: ['Egyptian grids', 'Mesopotamian seals', 'Greek meanders'],
      problemSolvingMoments: [
        '"How do we build pyramids that last forever?" → Golden ratio discoveries',
        '"How do we tell stories that repeat?" → Cylinder seal patterns',
        '"How do we make beauty that never ends?" → Greek key infinite patterns'
      ],
      characterArchetypes: ['Egyptian Scribe', 'Mesopotamian Architect', 'Greek Mathematician'],
      powers: ['Grid Vision', 'Seal Stamping', 'Infinite Loop'],
      teamChallenges: ['Building virtual pyramids using mathematical ratios'],
      spatialComplexityRange: [1, 3]
    },
    {
      era: 'Medieval Period (500-1400 CE)',
      corePatterns: ['Islamic 8-fold stars', 'Gothic rose windows', 'illuminated manuscripts'],
      problemSolvingMoments: [
        '"How do we reach toward heaven?" → Gothic arch mathematics',
        '"How do we show infinite divine beauty?" → Islamic tessellations',
        '"How do we make light dance?" → Rose window geometry'
      ],
      characterArchetypes: ['Islamic Mathematician', 'Gothic Master Builder', 'Illuminated Monk'],
      powers: ['Star Weaving', 'Light Bending', 'Sacred Geometry'],
      epicQuests: ['Design a cathedral that won\'t fall down'],
      spatialComplexityRange: [2, 4]
    },
    {
      era: 'Renaissance through Modern (1400-Present)',
      corePatterns: ['Perspective grids', 'fractal mathematics', 'algorithmic art'],
      problemSolvingMoments: [
        '"How do we show 3D on 2D?" → Perspective mathematics revolution',
        '"How do we find patterns in chaos?" → Fractal geometry',
        '"How do we create infinite new art?" → Algorithmic generation'
      ],
      characterArchetypes: ['Renaissance Artist-Scientist', 'Fractal Explorer', 'AI Pattern Designer'],
      powers: ['Dimensional Shift', 'Chaos Taming', 'Algorithm Weaving'],
      ultimateChallenge: 'Create new mathematical art forms',
      spatialComplexityRange: [3, 5]
    }
  ];

  // ===== MYTHOLOGICAL SHAPES & ACCESSORIES =====
  const mythologicalElements = [
    {
      culture: 'Egyptian',
      items: [
        {
          name: 'Ankh',
          shape: 'Cross with loop',
          geometry: 'Circle and perpendicular lines',
          deity: 'Isis',
          symbolism: 'Life',
          spatialComplexity: 1
        },
        {
          name: 'Eye of Horus',
          shape: 'Stylized eye',
          geometry: 'Triangular and circular elements',
          deity: 'Horus',
          symbolism: 'Protection',
          spatialComplexity: 2
        }
      ]
    },
    {
      culture: 'Greek',
      items: [
        {
          name: 'Thunderbolt of Zeus',
          shape: 'Zigzag lightning',
          geometry: 'Angular zigzag lines',
          deity: 'Zeus',
          symbolism: 'Divine power',
          spatialComplexity: 1
        },
        {
          name: 'Trident of Poseidon',
          shape: 'Three-pronged spear',
          geometry: 'Triangular arrangement',
          deity: 'Poseidon',
          symbolism: 'Control over seas',
          spatialComplexity: 1
        }
      ]
    },
    {
      culture: 'Hindu',
      items: [
        {
          name: 'Trishula of Shiva',
          shape: 'Three-pointed trident',
          geometry: 'Triple triangular points',
          deity: 'Shiva',
          symbolism: 'Destruction and creation',
          spatialComplexity: 2
        }
      ]
    },
    {
      culture: 'Norse',
      items: [
        {
          name: 'Mjolnir',
          shape: 'Rectangular hammer',
          geometry: 'Rectangular head with cylindrical handle',
          deity: 'Thor',
          symbolism: 'Divine strength',
          spatialComplexity: 2
        }
      ]
    }
  ];

  console.log('✅ COMPREHENSIVE CATALOG CREATED!');
  console.log(`📊 Cataloged ${patternQuestLessons.length} lesson series`);
  console.log(`🔢 Organized ${mathematicalPatterns.length} mathematical patterns`);
  console.log(`📜 Structured ${historicalProgression.length} historical eras`);
  console.log(`⚡ Collected ${mythologicalElements.reduce((sum, culture) => sum + culture.items.length, 0)} mythological elements`);

  return {
    patternQuestLessons,
    mathematicalPatterns,
    historicalProgression,
    mythologicalElements,
    totalAssetsCatalogued: patternQuestLessons.length + mathematicalPatterns.length + historicalProgression.length + mythologicalElements.length
  };
}

export async function populateFromCatalog() {
  console.log('🗂️ POPULATING DATABASE FROM COMPREHENSIVE CATALOG...');
  
  const catalog = await createComprehensiveCatalog();
  
  // Insert mathematical patterns as material culture
  const materialCultureData = catalog.mathematicalPatterns.map((pattern, index) => ({
    periodId: pattern.period.includes('Prehistoric') ? 'prehistory' :
              pattern.period.includes('Ancient') || pattern.period.includes('Classical') ? 'mesopotamia' :
              pattern.period.includes('Islamic') ? 'islamic_golden_age' : 'ancient_egypt',
    name: pattern.name,
    type: 'pattern',
    description: pattern.description,
    significance: pattern.culturalSignificance,
    primaryImageUrl: `/images/patterns/${pattern.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
    geometricFeatures: [pattern.mathConcept],
    spatialComplexity: pattern.spatialComplexity,
    mathematicalConcepts: [pattern.mathConcept],
    creationPurpose: pattern.culturalSignificance,
    socialSignificance: pattern.culturalSignificance,
    craftingTechniques: pattern.materialCulture,
  }));

  // Insert mythological elements as material culture
  const mythologicalMaterialCulture = catalog.mythologicalElements.flatMap(culture => 
    culture.items.map(item => ({
      periodId: culture.culture === 'Egyptian' ? 'ancient_egypt' :
                culture.culture === 'Greek' ? 'ancient_egypt' : // Using closest period
                'ancient_egypt', // Default
      name: item.name,
      type: 'mythological_object',
      description: `${item.symbolism} symbol associated with ${item.deity}`,
      significance: `Sacred object representing ${item.symbolism}`,
      primaryImageUrl: `/images/mythology/${item.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
      geometricFeatures: [item.geometry],
      spatialComplexity: item.spatialComplexity,
      mathematicalConcepts: [item.geometry],
      creationPurpose: `Divine symbol for ${item.deity}`,
      socialSignificance: `Religious significance in ${culture.culture} culture`,
      craftingTechniques: ['Sacred metalwork', 'Divine craftsmanship'],
    }))
  );

  await db.insert(materialCulture).values([...materialCultureData, ...mythologicalMaterialCulture]);

  // Create quests from Pattern Quest lessons
  const questsData = catalog.patternQuestLessons.flatMap(gradeData =>
    gradeData.lessons.map((lesson, index) => ({
      title: lesson.title,
      questType: 'discovery',
      xpReward: 100 + (lesson.spatialComplexity * 25),
      difficultyLevel: lesson.spatialComplexity + 1,
      estimatedTime: 45,
      patternFamily: lesson.patterns[0]?.includes('symmetry') ? 'symmetry' :
                    lesson.patterns[0]?.includes('sequence') || lesson.patterns[0]?.includes('tally') ? 'sequence' :
                    lesson.patterns[0]?.includes('triangle') || lesson.patterns[0]?.includes('circle') ? 'repetition' : 'repetition',
      status: 'available'
    }))
  );

  console.log('✅ DATABASE POPULATED FROM COMPREHENSIVE CATALOG!');
  console.log(`📚 Added ${materialCultureData.length + mythologicalMaterialCulture.length} material culture items`);
  console.log(`🎮 Created framework for ${questsData.length} quests`);
  
  return catalog;
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  populateFromCatalog().catch(console.error);
}