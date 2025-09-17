// Comprehensive myth taxonomy for the Tree of Patterns metaphor
// This defines the categories and themes that enable "lots more myths"

export const MYTH_ARCHETYPES = {
  // Origin & Discovery Stories
  CREATION: 'creation', // How patterns/shapes came to be
  DISCOVERY: 'discovery', // Finding/inventing mathematical concepts
  FIRST_TOOL: 'first_tool', // Origin stories of measurement/construction tools
  
  // Hero Journey & Transformation
  HERO_JOURNEY: 'hero_journey', // Classic hero's journey with geometric challenges
  TRANSFORMATION: 'transformation', // Characters who change/grow through pattern mastery
  WISDOM_SEEKER: 'wisdom_seeker', // Quest for mathematical understanding
  
  // Social & Cultural Development
  COOPERATION: 'cooperation', // Working together requires geometric planning
  CONFLICT_RESOLUTION: 'conflict_resolution', // Geometric fairness and division
  SOCIAL_ORDER: 'social_order', // How patterns create civilization structure
  
  // Sacred & Spiritual
  SACRED_GEOMETRY: 'sacred_geometry', // Divine patterns and cosmic order
  RITUAL_PATTERN: 'ritual_pattern', // Ceremonial uses of geometry
  COSMIC_HARMONY: 'cosmic_harmony', // Patterns that connect earth and sky
  
  // Innovation & Building
  ARCHITECTURAL_CHALLENGE: 'architectural_challenge', // Building problems requiring geometry
  MEASUREMENT_DILEMMA: 'measurement_dilemma', // Needing to measure accurately
  ARTISTIC_BREAKTHROUGH: 'artistic_breakthrough', // Aesthetic innovations
  
  // Teaching & Transmission
  MASTER_STUDENT: 'master_student', // Knowledge passing between generations
  CULTURAL_EXCHANGE: 'cultural_exchange', // Ideas spreading between civilizations
  PATTERN_RECOGNITION: 'pattern_recognition' // Learning to see mathematical patterns
} as const;

export const MATHEMATICAL_THEMES = {
  // Spatial Complexity 0: Basic Pattern Recognition
  COUNTING: 'counting', // One, two, three, many
  RHYTHM: 'rhythm', // Beat, repetition, cycles
  GROUPING: 'grouping', // Sets, collections, organization
  
  // Spatial Complexity 1: Simple Shapes & Measurement
  MEASUREMENT: 'measurement', // Length, distance, size comparison
  BASIC_SHAPES: 'basic_shapes', // Circle, square, triangle
  CONTAINMENT: 'containment', // Inside/outside, boundaries
  
  // Spatial Complexity 2: Proportion & Relationship
  PROPORTION: 'proportion', // Ratios, scaling, relative size
  BALANCE: 'balance', // Equilibrium, symmetry, center
  CONSTRUCTION: 'construction', // Building with geometric principles
  
  // Spatial Complexity 3: Complex Symmetry & Tessellation
  SYMMETRY: 'symmetry', // Reflection, rotation, transformation
  TESSELLATION: 'tessellation', // Patterns that fill space completely
  OPTIMIZATION: 'optimization', // Best use of space/materials
  
  // Spatial Complexity 4: Advanced Geometry & Planning
  PERSPECTIVE: 'perspective', // 3D representation, depth, viewpoint
  NAVIGATION: 'navigation', // Direction, orientation, mapping
  PRECISION: 'precision', // Exact measurement, fine accuracy
  
  // Spatial Complexity 5: Abstract Mathematical Thinking
  INFINITY: 'infinity', // Endless patterns, recursive structures
  TRANSFORMATION_GROUPS: 'transformation_groups', // Mathematical operations on patterns
  MATHEMATICAL_PROOF: 'mathematical_proof' // Logical reasoning about patterns
} as const;

export const UNIVERSAL_MOTIFS = {
  // Pattern Motifs (cross all cultures)
  SPIRAL: {
    id: 'spiral',
    name: 'The Sacred Spiral',
    universalPattern: 'Growth, journey, cycles of time and nature',
    geometricTags: ['spiral', 'curve', 'growth_pattern'],
    mathematicalConcepts: ['sequence', 'ratio', 'continuous_change'],
    spatialComplexityRange: { min: 1, max: 5 }
  },
  
  CIRCLE: {
    id: 'circle',
    name: 'The Perfect Round',
    universalPattern: 'Completeness, unity, protection, cycles',
    geometricTags: ['circle', 'center', 'radius', 'circumference'],
    mathematicalConcepts: ['symmetry', 'proportion', 'pi'],
    spatialComplexityRange: { min: 0, max: 4 }
  },
  
  CROSS_INTERSECTION: {
    id: 'cross_intersection',
    name: 'The Sacred Cross',
    universalPattern: 'Meeting of paths, four directions, balance',
    geometricTags: ['perpendicular', 'intersection', 'four_directions'],
    mathematicalConcepts: ['coordinate_system', 'quadrants', 'symmetry'],
    spatialComplexityRange: { min: 1, max: 3 }
  },
  
  TRIANGLE_STABILITY: {
    id: 'triangle_stability',
    name: 'The Stable Triangle',
    universalPattern: 'Strength, stability, hierarchy, pointing',
    geometricTags: ['triangle', 'three_points', 'angles'],
    mathematicalConcepts: ['triangulation', 'structural_stability', 'trigonometry'],
    spatialComplexityRange: { min: 1, max: 4 }
  },
  
  // Tool & Measurement Motifs
  MEASURING_TOOL: {
    id: 'measuring_tool',
    name: 'The First Measure',
    universalPattern: 'Need to quantify, compare, and standardize',
    geometricTags: ['measurement', 'standard_unit', 'comparison'],
    mathematicalConcepts: ['units', 'scale', 'proportion'],
    spatialComplexityRange: { min: 1, max: 3 }
  },
  
  DRAWING_COMPASS: {
    id: 'drawing_compass',
    name: 'The Circle Maker',
    universalPattern: 'Creating perfect curves, geometric construction',
    geometricTags: ['compass', 'circle_construction', 'radius'],
    mathematicalConcepts: ['geometric_construction', 'precision', 'center_point'],
    spatialComplexityRange: { min: 2, max: 5 }
  },
  
  // Architectural Motifs
  FOUNDATION_SQUARE: {
    id: 'foundation_square',
    name: 'The Sacred Foundation',
    universalPattern: 'Stable base, right angles, ordered beginning',
    geometricTags: ['square', 'right_angles', 'foundation'],
    mathematicalConcepts: ['perpendicular', 'grid', 'area'],
    spatialComplexityRange: { min: 1, max: 3 }
  },
  
  DOME_VAULT: {
    id: 'dome_vault',
    name: 'The Heavenly Dome',
    universalPattern: 'Covering space, reaching toward sky, protection',
    geometricTags: ['sphere', 'curved_surface', 'enclosure'],
    mathematicalConcepts: ['surface_area', 'structural_engineering', 'sphere_geometry'],
    spatialComplexityRange: { min: 3, max: 5 }
  },
  
  // Pattern & Decoration Motifs
  REPEATING_PATTERN: {
    id: 'repeating_pattern',
    name: 'The Endless Repeat',
    universalPattern: 'Rhythm, continuation, decorative beauty',
    geometricTags: ['repetition', 'pattern', 'rhythm'],
    mathematicalConcepts: ['sequence', 'iteration', 'periodicity'],
    spatialComplexityRange: { min: 0, max: 3 }
  },
  
  SYMMETRICAL_DESIGN: {
    id: 'symmetrical_design',
    name: 'The Mirror Balance',
    universalPattern: 'Balance, harmony, aesthetic perfection',
    geometricTags: ['symmetry', 'reflection', 'balance'],
    mathematicalConcepts: ['reflection_symmetry', 'axis', 'transformation'],
    spatialComplexityRange: { min: 2, max: 4 }
  },
  
  // Navigation & Space Motifs
  FOUR_DIRECTIONS: {
    id: 'four_directions',
    name: 'The Cardinal Points',
    universalPattern: 'Orientation, navigation, cosmic order',
    geometricTags: ['cardinal_directions', 'orientation', 'navigation'],
    mathematicalConcepts: ['coordinate_system', 'angles', 'direction'],
    spatialComplexityRange: { min: 1, max: 3 }
  },
  
  STAR_NAVIGATION: {
    id: 'star_navigation',
    name: 'The Guiding Stars',
    universalPattern: 'Finding way, following patterns in sky',
    geometricTags: ['star_patterns', 'celestial_navigation', 'angles'],
    mathematicalConcepts: ['angular_measurement', 'celestial_coordinates', 'triangulation'],
    spatialComplexityRange: { min: 2, max: 5 }
  }
} as const;

export const NARRATIVE_ARCS = {
  // The Counting Journey (SC 0 → SC 2)
  COUNTING_TO_CONSTRUCTION: {
    id: 'counting_to_construction',
    name: 'From Counting to Building',
    drivingTheme: 'How counting leads to measurement and construction',
    startingSpatialComplexity: 0,
    endingSpatialComplexity: 2,
    educationalObjective: 'Students see how basic counting evolves into architectural planning',
    mathematicalProgression: 'Counting → Grouping → Measuring → Planning → Building',
    culturalEvolution: 'Nomadic counting → Settled measurement → Architectural civilization'
  },
  
  // The Symmetry Discovery (SC 1 → SC 4) 
  SYMMETRY_MASTERY: {
    id: 'symmetry_mastery',
    name: 'The Symmetry Seekers',
    drivingTheme: 'Discovering and mastering symmetrical patterns',
    startingSpatialComplexity: 1,
    endingSpatialComplexity: 4,
    educationalObjective: 'Students understand how symmetry appears across cultures and complexity levels',
    mathematicalProgression: 'Simple reflection → Rotational symmetry → Complex tessellation → Group theory',
    culturalEvolution: 'Basic decoration → Religious art → Mathematical tessellation → Abstract patterns'
  },
  
  // The Measurement Quest (SC 1 → SC 3)
  MEASUREMENT_PRECISION: {
    id: 'measurement_precision',
    name: 'The Quest for Perfect Measure',
    drivingTheme: 'The drive toward increasingly precise measurement',
    startingSpatialComplexity: 1,
    endingSpatialComplexity: 3,
    educationalObjective: 'Students see how civilizations needed better measurement for advancement',
    mathematicalProgression: 'Body measurements → Standard units → Precise tools → Complex construction',
    culturalEvolution: 'Personal scale → Community standards → Imperial systems → Engineering precision'
  },
  
  // The Circle Mysteries (SC 1 → SC 5)
  CIRCLE_EXPLORATION: {
    id: 'circle_exploration',
    name: 'Mysteries of the Perfect Circle',
    drivingTheme: 'The eternal fascination with circular perfection',
    startingSpatialComplexity: 1,
    endingSpatialComplexity: 5,
    educationalObjective: 'Students explore how the circle appears in mathematics across cultures',
    mathematicalProgression: 'Drawing circles → Measuring circumference → Pi discovery → Infinite series',
    culturalEvolution: 'Sacred circles → Wheel invention → Astronomical observation → Mathematical abstraction'
  },
  
  // The Pattern Weavers (SC 0 → SC 4)
  PATTERN_EVOLUTION: {
    id: 'pattern_evolution',
    name: 'The Pattern Weavers',
    drivingTheme: 'How simple patterns become complex mathematical art',
    startingSpatialComplexity: 0,
    endingSpatialComplexity: 4,
    educationalObjective: 'Students see pattern complexity evolving across civilizations',
    mathematicalProgression: 'Simple repetition → Rhythm variation → Geometric patterns → Complex tessellation',
    culturalEvolution: 'Basic crafts → Decorative art → Architectural ornament → Mathematical art'
  },
  
  // The Space Builders (SC 2 → SC 5)
  SPACE_MASTERY: {
    id: 'space_mastery',
    name: 'Masters of Sacred Space',
    drivingTheme: 'Creating meaningful spaces through geometric understanding',
    startingSpatialComplexity: 2,
    endingSpatialComplexity: 5,
    educationalObjective: 'Students understand how geometric mastery creates inspiring architecture',
    mathematicalProgression: 'Basic construction → Proportional design → Complex planning → Engineered marvels',
    culturalEvolution: 'Simple shelters → Sacred buildings → Monumental architecture → Engineering wonders'
  }
} as const;

// Helper function to get motifs for a specific spatial complexity range
export function getMotifsForSpatialComplexity(minSC: number, maxSC: number) {
  return Object.values(UNIVERSAL_MOTIFS).filter(motif => 
    motif.spatialComplexityRange.min <= maxSC && 
    motif.spatialComplexityRange.max >= minSC
  );
}

// Helper function to get appropriate archetype for a mathematical theme
export function getArchetypesForTheme(theme: string) {
  const themeToArchetypes: Record<string, string[]> = {
    [MATHEMATICAL_THEMES.COUNTING]: [MYTH_ARCHETYPES.DISCOVERY, MYTH_ARCHETYPES.FIRST_TOOL],
    [MATHEMATICAL_THEMES.MEASUREMENT]: [MYTH_ARCHETYPES.MEASUREMENT_DILEMMA, MYTH_ARCHETYPES.ARCHITECTURAL_CHALLENGE],
    [MATHEMATICAL_THEMES.SYMMETRY]: [MYTH_ARCHETYPES.SACRED_GEOMETRY, MYTH_ARCHETYPES.ARTISTIC_BREAKTHROUGH],
    [MATHEMATICAL_THEMES.CONSTRUCTION]: [MYTH_ARCHETYPES.ARCHITECTURAL_CHALLENGE, MYTH_ARCHETYPES.COOPERATION],
    [MATHEMATICAL_THEMES.INFINITY]: [MYTH_ARCHETYPES.COSMIC_HARMONY, MYTH_ARCHETYPES.WISDOM_SEEKER],
  };
  
  return themeToArchetypes[theme] || [MYTH_ARCHETYPES.DISCOVERY];
}