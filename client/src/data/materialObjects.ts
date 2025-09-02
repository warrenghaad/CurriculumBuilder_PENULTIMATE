// Material Objects Database - Historical artifacts for geometric learning
// Based on Dover Publications and other historical sources

export interface GeometricProperty {
  concept: string;
  description: string;
  visualExample: string;
  gradeRelevance: string[];
}

export interface MaterialObject {
  id: string;
  title: string;
  civilization: string;
  period: string;
  category: 'tools' | 'architecture' | 'art' | 'measurement' | 'mechanical' | 'religious' | 'domestic';
  emoji: string;
  description: string;
  historicalContext: string;
  geometricProperties: GeometricProperty[];
  educationalValue: string[];
  gradeLevel: string[];
  imageSource?: string; // For Dover Publication references
  interactiveElements: string[];
  crossReferences: string[]; // Links to other objects or civilizations
  activities: {
    decomposition: string[];
    construction: string[];
    analysis: string[];
    cultural: string[];
  };
}

export const materialObjects: MaterialObject[] = [
  {
    id: 'mesopotamian-wheel',
    title: 'The Mesopotamian Wheel',
    civilization: 'mesopotamia',
    period: 'c. 3500 BCE',
    category: 'mechanical',
    emoji: '🛞',
    description: 'The first systematic use of circular motion for transportation, representing humanity\'s first conscious manipulation of circular geometry.',
    historicalContext: 'Developed in Mesopotamia around 3500 BCE, the wheel revolutionized transportation and demonstrated early understanding of circular perfection and rotational mechanics.',
    geometricProperties: [
      {
        concept: 'Perfect Circle',
        description: 'The wheel demonstrates the practical application of a perfect circle in engineering',
        visualExample: 'Uniform radius from center to rim',
        gradeRelevance: ['K-1', '2-3', '4-5', '6-8']
      },
      {
        concept: 'Rotational Symmetry',
        description: 'The wheel looks identical when rotated any amount around its center',
        visualExample: 'Any spoke can align with any other spoke',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Mechanical Advantage',
        description: 'The circular form reduces friction and allows efficient motion',
        visualExample: 'Rolling motion vs. sliding motion',
        gradeRelevance: ['6-8']
      }
    ],
    educationalValue: [
      'Introduction to circular geometry',
      'Understanding symmetry in functional design',
      'Connection between geometry and engineering',
      'Historical importance of geometric innovation'
    ],
    gradeLevel: ['K-1', '2-3', '4-5', '6-8'],
    imageSource: 'Dover Publications - Ancient Transportation',
    interactiveElements: [
      'Rotate wheel to show symmetry',
      'Compare with square wheel to show efficiency',
      'Measure radius and circumference'
    ],
    crossReferences: ['egyptian-chariot-wheel', 'greek-water-wheel'],
    activities: {
      decomposition: [
        'Identify circles within the wheel structure',
        'Find the center point and measure radius',
        'Count spokes and analyze symmetry'
      ],
      construction: [
        'Draw perfect circles using compass',
        'Build wheel model with equal spokes',
        'Create rotation demonstration'
      ],
      analysis: [
        'Compare wheel efficiency to other shapes',
        'Measure and calculate circumference',
        'Study rotational motion physics'
      ],
      cultural: [
        'Research transportation before wheels',
        'Study wheel spread across civilizations',
        'Connect to modern wheel applications'
      ]
    }
  },

  {
    id: 'egyptian-pyramid-blocks',
    title: 'Egyptian Pyramid Limestone Blocks',
    civilization: 'ancient_egypt',
    period: 'c. 2580 BCE',
    category: 'architecture',
    emoji: '🧱',
    description: 'Precisely cut limestone blocks that demonstrate advanced understanding of rectangular geometry and structural engineering.',
    historicalContext: 'Used in the Great Pyramid of Giza, these blocks show Egyptian mastery of geometric precision and large-scale construction planning.',
    geometricProperties: [
      {
        concept: 'Rectangular Prism',
        description: 'Each block is a carefully measured rectangular solid',
        visualExample: 'Length, width, height all at right angles',
        gradeRelevance: ['K-1', '2-3', '4-5', '6-8']
      },
      {
        concept: 'Tessellation',
        description: 'Blocks fit together without gaps to form solid walls',
        visualExample: 'Interlocking pattern like 3D puzzle pieces',
        gradeRelevance: ['2-3', '4-5', '6-8']
      },
      {
        concept: 'Structural Geometry',
        description: 'Shape designed for maximum stability and strength',
        visualExample: 'Weight distribution through rectangular forms',
        gradeRelevance: ['4-5', '6-8']
      }
    ],
    educationalValue: [
      'Understanding 3D rectangular shapes',
      'Learning about tessellation and fitting',
      'Connecting geometry to architecture',
      'Appreciating precision in ancient engineering'
    ],
    gradeLevel: ['K-1', '2-3', '4-5', '6-8'],
    imageSource: 'Dover Publications - Egyptian Architecture',
    interactiveElements: [
      'Stack blocks to build mini pyramid',
      'Measure block dimensions',
      'Test tessellation patterns'
    ],
    crossReferences: ['greek-marble-columns', 'roman-concrete-blocks'],
    activities: {
      decomposition: [
        'Identify rectangles on each face',
        'Count edges, faces, and vertices',
        'Find parallel and perpendicular lines'
      ],
      construction: [
        'Build rectangular blocks from clay',
        'Create tessellation pattern with blocks',
        'Design stable pyramid structure'
      ],
      analysis: [
        'Calculate block volume and surface area',
        'Study weight distribution in pyramid',
        'Compare to modern building blocks'
      ],
      cultural: [
        'Research pyramid construction methods',
        'Study Egyptian measurement systems',
        'Connect to modern architecture'
      ]
    }
  },

  {
    id: 'greek-compass',
    title: 'Ancient Greek Compass',
    civilization: 'ancient_greece',
    period: 'c. 600 BCE',
    category: 'tools',
    emoji: '📐',
    description: 'The mathematical compass used by Greek geometers to construct perfect circles and explore geometric relationships.',
    historicalContext: 'Essential tool for Greek mathematicians like Euclid, enabling the precise construction of geometric figures and mathematical proofs.',
    geometricProperties: [
      {
        concept: 'Circle Construction',
        description: 'Creates perfect circles with fixed radius',
        visualExample: 'All points equidistant from center',
        gradeRelevance: ['2-3', '4-5', '6-8']
      },
      {
        concept: 'Radius Relationship',
        description: 'Demonstrates fixed distance from center to circumference',
        visualExample: 'Compass legs show radius length',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Geometric Construction',
        description: 'Enables creation of complex geometric figures',
        visualExample: 'Intersecting circles create polygons',
        gradeRelevance: ['6-8']
      }
    ],
    educationalValue: [
      'Understanding circle properties',
      'Learning precise geometric construction',
      'Connecting tools to mathematical thinking',
      'Appreciating Greek mathematical legacy'
    ],
    gradeLevel: ['2-3', '4-5', '6-8'],
    imageSource: 'Dover Publications - Greek Mathematical Instruments',
    interactiveElements: [
      'Use virtual compass to draw circles',
      'Adjust radius and observe changes',
      'Construct geometric patterns'
    ],
    crossReferences: ['roman-surveying-tools', 'islamic-geometric-instruments'],
    activities: {
      decomposition: [
        'Identify the two legs of the compass',
        'Understand pivot point and drawing point',
        'Observe radius creation'
      ],
      construction: [
        'Draw circles of different sizes',
        'Create intersecting circle patterns',
        'Construct basic polygons'
      ],
      analysis: [
        'Measure radius and circumference',
        'Study relationship between radius and area',
        'Compare hand-drawn vs compass circles'
      ],
      cultural: [
        'Research Greek mathematical achievements',
        'Study compass use in ancient education',
        'Connect to modern drafting tools'
      ]
    }
  },

  {
    id: 'islamic-geometric-tile',
    title: 'Islamic Geometric Tile',
    civilization: 'islamic',
    period: 'c. 1000 CE',
    category: 'art',
    emoji: '🔷',
    description: 'Intricately designed ceramic tiles demonstrating complex geometric patterns and mathematical tessellation principles.',
    historicalContext: 'Found in mosques and palaces across the Islamic world, these tiles represent the pinnacle of geometric art and mathematical understanding.',
    geometricProperties: [
      {
        concept: 'Complex Tessellation',
        description: 'Multiple geometric shapes fit together in repeating patterns',
        visualExample: 'Stars, polygons, and connecting shapes',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Symmetry Groups',
        description: 'Patterns exhibit multiple types of symmetry simultaneously',
        visualExample: 'Rotational and reflective symmetry',
        gradeRelevance: ['6-8']
      },
      {
        concept: 'Mathematical Precision',
        description: 'Angles and proportions follow strict mathematical rules',
        visualExample: 'Perfect angular relationships',
        gradeRelevance: ['6-8']
      }
    ],
    educationalValue: [
      'Understanding complex pattern creation',
      'Learning about symmetry in art',
      'Connecting mathematics to cultural expression',
      'Appreciating Islamic mathematical contributions'
    ],
    gradeLevel: ['4-5', '6-8'],
    imageSource: 'Dover Publications - Islamic Patterns',
    interactiveElements: [
      'Rotate tile to show symmetries',
      'Connect multiple tiles to form patterns',
      'Color different geometric elements'
    ],
    crossReferences: ['moorish-architecture', 'persian-carpet-patterns'],
    activities: {
      decomposition: [
        'Identify individual shapes in pattern',
        'Count sides of polygons',
        'Find lines of symmetry'
      ],
      construction: [
        'Draw basic star and polygon shapes',
        'Create tessellation patterns',
        'Design original Islamic-style pattern'
      ],
      analysis: [
        'Calculate angles in polygons',
        'Study symmetry transformations',
        'Measure pattern repetition units'
      ],
      cultural: [
        'Research Islamic geometric art',
        'Study mathematical contributions',
        'Connect to modern pattern design'
      ]
    }
  },

  {
    id: 'indian-mandala-compass',
    title: 'Indian Mandala Construction Tool',
    civilization: 'indian',
    period: 'c. 500 CE',
    category: 'religious',
    emoji: '🧭',
    description: 'Specialized compass used in creating sacred mandalas, demonstrating radial symmetry and spiritual geometry.',
    historicalContext: 'Used by Hindu and Buddhist artists to create precise mandala designs for meditation and spiritual practice.',
    geometricProperties: [
      {
        concept: 'Radial Symmetry',
        description: 'All elements radiate from central point',
        visualExample: 'Spokes extending from hub like wheel',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Concentric Circles',
        description: 'Multiple circles sharing the same center',
        visualExample: 'Rings within rings like tree growth',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Sacred Proportion',
        description: 'Geometric relationships based on spiritual significance',
        visualExample: 'Golden ratio and harmonic divisions',
        gradeRelevance: ['6-8']
      }
    ],
    educationalValue: [
      'Understanding radial symmetry',
      'Learning about circles and centers',
      'Connecting geometry to spirituality',
      'Appreciating Indian mathematical traditions'
    ],
    gradeLevel: ['4-5', '6-8'],
    imageSource: 'Dover Publications - Indian Sacred Geometry',
    interactiveElements: [
      'Create mandala with adjustable symmetry',
      'Add layers of concentric patterns',
      'Explore different radial divisions'
    ],
    crossReferences: ['tibetan-sand-mandala', 'buddhist-wheel-symbol'],
    activities: {
      decomposition: [
        'Find center point of mandala',
        'Count radial divisions',
        'Identify concentric circles'
      ],
      construction: [
        'Draw mandala with compass',
        'Create radial symmetry patterns',
        'Design personal meditation mandala'
      ],
      analysis: [
        'Measure angles in radial divisions',
        'Study proportion relationships',
        'Calculate area of concentric regions'
      ],
      cultural: [
        'Research mandala spiritual significance',
        'Study Indian mathematical texts',
        'Connect to modern mandala therapy'
      ]
    }
  },

  {
    id: 'renaissance-perspective-grid',
    title: 'Renaissance Perspective Grid',
    civilization: 'renaissance',
    period: 'c. 1400 CE',
    category: 'art',
    emoji: '🖼️',
    description: 'Mathematical grid system used by Renaissance artists to create realistic three-dimensional perspective in paintings.',
    historicalContext: 'Developed during the Italian Renaissance, this tool revolutionized art by applying mathematical principles to visual representation.',
    geometricProperties: [
      {
        concept: 'Linear Perspective',
        description: 'Parallel lines converge to vanishing points',
        visualExample: 'Railroad tracks appearing to meet in distance',
        gradeRelevance: ['6-8']
      },
      {
        concept: 'Proportional Scaling',
        description: 'Objects appear smaller as distance increases',
        visualExample: 'Similar triangles at different scales',
        gradeRelevance: ['4-5', '6-8']
      },
      {
        concept: 'Grid Geometry',
        description: 'Rectangular grid provides measurement framework',
        visualExample: 'Graph paper for precise positioning',
        gradeRelevance: ['4-5', '6-8']
      }
    ],
    educationalValue: [
      'Understanding 3D representation on 2D surfaces',
      'Learning about proportion and scale',
      'Connecting mathematics to artistic technique',
      'Appreciating Renaissance innovation'
    ],
    gradeLevel: ['4-5', '6-8'],
    imageSource: 'Dover Publications - Renaissance Art Techniques',
    interactiveElements: [
      'Adjust vanishing point position',
      'Draw objects in perspective',
      'Compare with and without grid'
    ],
    crossReferences: ['roman-architectural-drawings', 'modern-technical-drawing'],
    activities: {
      decomposition: [
        'Identify grid lines and intersections',
        'Find vanishing points',
        'Trace perspective lines'
      ],
      construction: [
        'Draw perspective grid',
        'Create 3D cube in perspective',
        'Design room interior with grid'
      ],
      analysis: [
        'Measure proportional relationships',
        'Study angle convergence',
        'Calculate scale factors'
      ],
      cultural: [
        'Research Renaissance art techniques',
        'Study mathematical influence on art',
        'Connect to modern 3D graphics'
      ]
    }
  }
];

// Helper functions for filtering and searching objects
export const getObjectsByCivilization = (civilization: string): MaterialObject[] => {
  if (civilization === 'all') return materialObjects;
  return materialObjects.filter(obj => obj.civilization === civilization);
};

export const getObjectsByCategory = (category: string): MaterialObject[] => {
  if (category === 'all') return materialObjects;
  return materialObjects.filter(obj => obj.category === category);
};

export const getObjectsByGradeLevel = (gradeLevel: string): MaterialObject[] => {
  return materialObjects.filter(obj => obj.gradeLevel.includes(gradeLevel));
};

export const searchObjects = (query: string): MaterialObject[] => {
  const lowercaseQuery = query.toLowerCase();
  return materialObjects.filter(obj => 
    obj.title.toLowerCase().includes(lowercaseQuery) ||
    obj.description.toLowerCase().includes(lowercaseQuery) ||
    obj.civilization.toLowerCase().includes(lowercaseQuery) ||
    obj.geometricProperties.some(prop => 
      prop.concept.toLowerCase().includes(lowercaseQuery) ||
      prop.description.toLowerCase().includes(lowercaseQuery)
    )
  );
};

// Utility to get objects related to specific geometric concepts
export const getObjectsByGeometricConcept = (concept: string): MaterialObject[] => {
  return materialObjects.filter(obj =>
    obj.geometricProperties.some(prop =>
      prop.concept.toLowerCase().includes(concept.toLowerCase())
    )
  );
};