// Comprehensive seed data for "lots more myths" - expanding to 24+ total myths
// This adds rich mythological content across cultures and spatial complexity levels

import { MYTH_ARCHETYPES, MATHEMATICAL_THEMES, UNIVERSAL_MOTIFS } from './mythTaxonomy';

export const COMPREHENSIVE_MYTHS = [
  // ========== PREHISTORIC ERA (SC 0-1) ==========
  {
    id: 'prehistoric_first_count',
    title: 'The First Counting Song',
    description: 'How the earliest humans discovered rhythm and repetition in nature',
    periodId: 'prehistory',
    spatialComplexity: 0,
    archetype: MYTH_ARCHETYPES.DISCOVERY,
    mathematicalTheme: MATHEMATICAL_THEMES.COUNTING,
    gradeAppropriate: ['K-1', '2-3'],
    moralLesson: 'Numbers and patterns exist everywhere in nature',
    geometricElements: ['rhythm', 'repetition', 'grouping'],
    storyContent: 'When the first human heard their heartbeat, they began to count. One beat, two beats, three beats... This became the first song, and all mathematics began with this simple rhythm.',
    culturalContext: 'Universal human experience of discovering pattern and rhythm',
    educationalObjective: 'Introduction to counting and pattern recognition'
  },
  
  {
    id: 'prehistoric_cave_spiral',
    title: 'The Great Spiral Cave',
    description: 'A shaman discovers the spiral pattern that connects earth and sky',
    periodId: 'prehistory',
    spatialComplexity: 1,
    archetype: MYTH_ARCHETYPES.SACRED_GEOMETRY,
    mathematicalTheme: MATHEMATICAL_THEMES.BASIC_SHAPES,
    gradeAppropriate: ['K-1', '2-3', '4-5'],
    moralLesson: 'Natural patterns hold spiritual and practical wisdom',
    geometricElements: ['spiral', 'center_point', 'continuous_curve'],
    storyContent: 'Deep in the painted caves, the shaman traced spirals that matched the galaxies above, the shells by the sea, and the unfurling ferns. The spiral became the path between worlds.',
    culturalContext: 'Cave art traditions and astronomical observation',
    educationalObjective: 'Understanding spirals as a fundamental natural pattern'
  },

  // ========== MESOPOTAMIAN CIVILIZATION (SC 1-3) ==========
  {
    id: 'mesopotamia_irrigation_grid',
    title: 'Enki and the Sacred Channels',
    description: 'The water god teaches humans to divide land using geometric channels',
    periodId: 'mesopotamia',
    spatialComplexity: 2,
    archetype: MYTH_ARCHETYPES.COOPERATION,
    mathematicalTheme: MATHEMATICAL_THEMES.MEASUREMENT,
    gradeAppropriate: ['2-3', '4-5'],
    moralLesson: 'Fair division requires geometric thinking and cooperation',
    geometricElements: ['grid_system', 'parallel_lines', 'right_angles'],
    storyContent: 'When the floods receded, Enki showed the farmers how to divide the fertile land fairly. Using straight channels and right angles, every family received equal water and equal land.',
    culturalContext: 'Mesopotamian irrigation systems and early urban planning',
    educationalObjective: 'Introduction to area, measurement, and fair division'
  },

  {
    id: 'mesopotamia_tower_proportion',
    title: 'The Builder\'s Secret Ratio',
    description: 'Ancient architects discover the golden proportion in temple construction',
    periodId: 'mesopotamia',
    spatialComplexity: 3,
    archetype: MYTH_ARCHETYPES.ARCHITECTURAL_CHALLENGE,
    mathematicalTheme: MATHEMATICAL_THEMES.PROPORTION,
    gradeAppropriate: ['4-5', '6-8'],
    moralLesson: 'Beautiful buildings follow mathematical harmonies',
    geometricElements: ['rectangles', 'proportional_scaling', 'geometric_progression'],
    storyContent: 'The master builder discovered that when the height and width of each temple level followed the sacred ratio, the ziggurat seemed to reach toward heaven with perfect harmony.',
    culturalContext: 'Mesopotamian ziggurats and early architectural proportions',
    educationalObjective: 'Introduction to ratios, proportions, and scaling'
  },

  // ========== ANCIENT EGYPTIAN CIVILIZATION (SC 2-4) ==========
  {
    id: 'egypt_rope_stretchers',
    title: 'The Rope Stretchers\' Triangle',
    description: 'Priests discover the 3-4-5 triangle for creating perfect right angles',
    periodId: 'ancient_egypt',
    spatialComplexity: 2,
    archetype: MYTH_ARCHETYPES.FIRST_TOOL,
    mathematicalTheme: MATHEMATICAL_THEMES.CONSTRUCTION,
    gradeAppropriate: ['4-5', '6-8'],
    moralLesson: 'Simple tools can achieve perfect precision',
    geometricElements: ['right_triangle', 'rope_measurement', 'pythagorean_relationship'],
    storyContent: 'The harpedonaptai (rope stretchers) discovered that a rope with knots at 3, 4, and 5 units always formed a perfect corner. This sacred triangle rebuilt Egypt after every flood.',
    culturalContext: 'Egyptian surveying techniques and flood recovery',
    educationalObjective: 'Pythagorean theorem and practical geometry'
  },

  {
    id: 'egypt_pyramid_orientation',
    title: 'The Star Alignment Mystery',
    description: 'Astronomers use stellar geometry to orient the Great Pyramid',
    periodId: 'ancient_egypt',
    spatialComplexity: 4,
    archetype: MYTH_ARCHETYPES.COSMIC_HARMONY,
    mathematicalTheme: MATHEMATICAL_THEMES.NAVIGATION,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Earthly structures can mirror celestial perfection',
    geometricElements: ['cardinal_directions', 'angular_measurement', 'celestial_alignment'],
    storyContent: 'The pyramid builders waited for the perfect night when the circumpolar stars aligned. Using precise sighting techniques, they oriented the pyramid to match the eternal rotation of the heavens.',
    culturalContext: 'Egyptian astronomy and pyramid construction techniques',
    educationalObjective: 'Angular measurement, compass directions, and coordinate systems'
  },

  {
    id: 'egypt_papyrus_fractions',
    title: 'Ahmes and the Eye of Horus',
    description: 'A scribe discovers how to represent any fraction using Egyptian unit fractions',
    periodId: 'ancient_egypt',
    spatialComplexity: 3,
    archetype: MYTH_ARCHETYPES.WISDOM_SEEKER,
    mathematicalTheme: MATHEMATICAL_THEMES.PROPORTION,
    gradeAppropriate: ['4-5', '6-8'],
    moralLesson: 'Complex problems can be solved by breaking them into simpler parts',
    geometricElements: ['fractional_parts', 'unit_division', 'proportional_representation'],
    storyContent: 'When Ahmes needed to divide grain fairly among many workers, he discovered that any portion could be expressed as a sum of "unit fractions" - each representing one part of a whole.',
    culturalContext: 'Egyptian mathematics and the Rhind Papyrus',
    educationalObjective: 'Understanding fractions and proportional reasoning'
  },

  // ========== ANCIENT GREEK CIVILIZATION (SC 3-5) ==========
  {
    id: 'greece_pentagram_discovery',
    title: 'Pythagoras and the Perfect Pentagon',
    description: 'The Pythagoreans discover the mystical properties of the five-pointed star',
    periodId: 'ancient_greece',
    spatialComplexity: 4,
    archetype: MYTH_ARCHETYPES.SACRED_GEOMETRY,
    mathematicalTheme: MATHEMATICAL_THEMES.SYMMETRY,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Mathematical beauty reveals divine harmony',
    geometricElements: ['pentagon', 'pentagram', 'golden_ratio', 'rotational_symmetry'],
    storyContent: 'When Pythagoras constructed the perfect pentagon, he discovered that its diagonals divided each other in the golden ratio. This became the secret symbol of the mathematical brotherhood.',
    culturalContext: 'Pythagorean philosophy and geometric mysticism',
    educationalObjective: 'Regular polygons, symmetry, and irrational numbers'
  },

  {
    id: 'greece_parallel_postulate',
    title: 'Euclid\'s Great Question',
    description: 'A geometric explorer discovers the mystery of parallel lines',
    periodId: 'ancient_greece',
    spatialComplexity: 5,
    archetype: MYTH_ARCHETYPES.WISDOM_SEEKER,
    mathematicalTheme: MATHEMATICAL_THEMES.MATHEMATICAL_PROOF,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Some mathematical truths cannot be proven from simpler truths',
    geometricElements: ['parallel_lines', 'angles', 'geometric_proof'],
    storyContent: 'Euclid wondered: if two lines are crossed by a third, and the interior angles sum to less than two right angles, will the lines eventually meet? This question would puzzle mathematicians for 2000 years.',
    culturalContext: 'Greek geometric rigor and axiomatic thinking',
    educationalObjective: 'Introduction to geometric proof and logical reasoning'
  },

  // ========== ISLAMIC GOLDEN AGE (SC 3-5) ==========
  {
    id: 'islamic_tessellation_craft',
    title: 'The Master Tiler\'s Pattern',
    description: 'A craftsman discovers how to fill space completely with geometric patterns',
    periodId: 'islamic_golden_age',
    spatialComplexity: 4,
    archetype: MYTH_ARCHETYPES.ARTISTIC_BREAKTHROUGH,
    mathematicalTheme: MATHEMATICAL_THEMES.TESSELLATION,
    gradeAppropriate: ['4-5', '6-8'],
    moralLesson: 'Infinite beauty can emerge from finite rules',
    geometricElements: ['regular_polygons', 'tessellation', 'transformational_symmetry'],
    storyContent: 'The master tiler meditated on the Quranic verse about Allah\'s infinite patterns. He discovered that octagons and squares could tile forever, creating gardens of geometric paradise that never ended.',
    culturalContext: 'Islamic geometric art and architectural decoration',
    educationalObjective: 'Tessellations, transformations, and pattern analysis'
  },

  {
    id: 'islamic_algebra_gardens',
    title: 'Al-Khwarizmi\'s Garden Problem',
    description: 'A mathematician solves land division using algebraic thinking',
    periodId: 'islamic_golden_age',
    spatialComplexity: 3,
    archetype: MYTH_ARCHETYPES.MEASUREMENT_DILEMMA,
    mathematicalTheme: MATHEMATICAL_THEMES.CONSTRUCTION,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Abstract thinking can solve practical problems',
    geometricElements: ['square_completion', 'algebraic_areas', 'geometric_algebra'],
    storyContent: 'When the caliph needed to divide a square garden so that each section had equal area but different shapes, Al-Khwarizmi used "completing the square" to solve what seemed impossible.',
    culturalContext: 'Islamic mathematics and the development of algebra',
    educationalObjective: 'Introduction to algebraic problem-solving and area concepts'
  },

  {
    id: 'islamic_astrolabe_wisdom',
    title: 'The Celestial Computer',
    description: 'Astronomers create a mechanical device that captures the geometry of the heavens',
    periodId: 'islamic_golden_age',
    spatialComplexity: 5,
    archetype: MYTH_ARCHETYPES.FIRST_TOOL,
    mathematicalTheme: MATHEMATICAL_THEMES.PRECISION,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Mathematical tools can extend human understanding beyond natural limits',
    geometricElements: ['stereographic_projection', 'circular_scales', 'coordinate_transformation'],
    storyContent: 'The astrolabe makers discovered how to project the entire celestial sphere onto a flat disc. This "computer of the ancients" could solve astronomical problems with mechanical precision.',
    culturalContext: 'Islamic astronomical instruments and scientific computation',
    educationalObjective: 'Coordinate systems, projection, and scientific instrumentation'
  },

  // ========== CROSS-CULTURAL PATTERNS (All SC levels) ==========
  {
    id: 'universal_circle_stories',
    title: 'The Circle That Connects All Peoples',
    description: 'How every culture discovered the perfect round and its mysterious number π',
    periodId: 'all_cultures',
    spatialComplexity: 2,
    archetype: MYTH_ARCHETYPES.PATTERN_RECOGNITION,
    mathematicalTheme: MATHEMATICAL_THEMES.PROPORTION,
    gradeAppropriate: ['2-3', '4-5', '6-8'],
    moralLesson: 'Mathematical truths are universal across all human cultures',
    geometricElements: ['circle', 'circumference', 'diameter', 'pi_ratio'],
    storyContent: 'In Egypt, Babylon, China, and India, wheel-makers and astronomers all discovered the same mystery: the distance around any circle is always a little more than three times its width. This number π connects all civilizations.',
    culturalContext: 'Universal mathematical discoveries across cultures',
    educationalObjective: 'Introduction to π and the universality of mathematical truth'
  },

  {
    id: 'universal_symmetry_dance',
    title: 'The Great Symmetry Dance',
    description: 'How symmetrical patterns appear in all cultures through art, architecture, and ritual',
    periodId: 'all_cultures',
    spatialComplexity: 3,
    archetype: MYTH_ARCHETYPES.CULTURAL_EXCHANGE,
    mathematicalTheme: MATHEMATICAL_THEMES.BALANCE,
    gradeAppropriate: ['K-1', '2-3', '4-5'],
    moralLesson: 'Symmetry creates beauty and harmony that all humans recognize',
    geometricElements: ['reflection_symmetry', 'rotational_symmetry', 'pattern_balance'],
    storyContent: 'From Native American mandalas to Islamic stars to Gothic roses, every culture discovers that balanced, symmetrical patterns speak to the human heart. The dance of symmetry unites all peoples.',
    culturalContext: 'Cross-cultural appreciation of symmetrical beauty',
    educationalObjective: 'Recognition of symmetry as a universal aesthetic principle'
  },

  // ========== MODERN BRIDGE STORIES (SC 4-5) ==========
  {
    id: 'bridge_fibonacci_nature',
    title: 'The Secret Code in Nature',
    description: 'A naturalist discovers the hidden number sequence that governs growth patterns',
    periodId: 'renaissance',
    spatialComplexity: 4,
    archetype: MYTH_ARCHETYPES.DISCOVERY,
    mathematicalTheme: MATHEMATICAL_THEMES.INFINITY,
    gradeAppropriate: ['6-8'],
    moralLesson: 'Nature follows mathematical laws that we can discover and understand',
    geometricElements: ['spiral_growth', 'fibonacci_sequence', 'golden_ratio'],
    storyContent: 'Leonardo da Vinci noticed that pinecones, sunflowers, and nautilus shells all followed the same mysterious number pattern: 1, 1, 2, 3, 5, 8, 13... Each number was the sum of the two before it.',
    culturalContext: 'Renaissance integration of art, nature, and mathematics',
    educationalObjective: 'Sequences, patterns in nature, and mathematical modeling'
  },

  {
    id: 'bridge_perspective_art',
    title: 'The Illusion Masters',
    description: 'Renaissance artists discover how to create depth using mathematical perspective',
    periodId: 'renaissance',
    spatialComplexity: 4,
    archetype: MYTH_ARCHETYPES.ARTISTIC_BREAKTHROUGH,
    mathematicalTheme: MATHEMATICAL_THEMES.PERSPECTIVE,
    gradeAppropriate: ['4-5', '6-8'],
    moralLesson: 'Mathematical techniques can create powerful illusions and art',
    geometricElements: ['vanishing_point', 'perspective_lines', 'proportional_reduction'],
    storyContent: 'Brunelleschi discovered the secret of making flat paintings look deep. By drawing all parallel lines to meet at a single vanishing point, artists could trick the eye into seeing three dimensions.',
    culturalContext: 'Renaissance art and the development of linear perspective',
    educationalObjective: 'Understanding 3D representation and perspective drawing'
  }
];

// Motif connections for the new myths
export const MYTH_MOTIF_CONNECTIONS = {
  'prehistoric_first_count': ['repeating_pattern'],
  'prehistoric_cave_spiral': ['spiral'],
  'mesopotamia_irrigation_grid': ['foundation_square', 'four_directions'],
  'mesopotamia_tower_proportion': ['foundation_square'],
  'egypt_rope_stretchers': ['triangle_stability', 'measuring_tool'],
  'egypt_pyramid_orientation': ['four_directions', 'star_navigation'],
  'egypt_papyrus_fractions': ['measuring_tool'],
  'greece_pentagram_discovery': ['symmetrical_design'],
  'greece_parallel_postulate': ['foundation_square'],
  'islamic_tessellation_craft': ['symmetrical_design', 'repeating_pattern'],
  'islamic_algebra_gardens': ['foundation_square', 'measuring_tool'],
  'islamic_astrolabe_wisdom': ['circle', 'star_navigation'],
  'universal_circle_stories': ['circle'],
  'universal_symmetry_dance': ['symmetrical_design'],
  'bridge_fibonacci_nature': ['spiral'],
  'bridge_perspective_art': ['foundation_square']
};

// Narrative arc node connections
export const ARC_MYTH_NODE_CONNECTIONS = {
  'counting_to_construction': [
    { mythId: 'prehistoric_first_count', nodeOrder: 1, role: 'foundation' },
    { mythId: 'mesopotamia_irrigation_grid', nodeOrder: 2, role: 'development' },
    { mythId: 'egypt_rope_stretchers', nodeOrder: 3, role: 'culmination' }
  ],
  'symmetry_mastery': [
    { mythId: 'prehistoric_cave_spiral', nodeOrder: 1, role: 'discovery' },
    { mythId: 'greece_pentagram_discovery', nodeOrder: 2, role: 'mastery' },
    { mythId: 'islamic_tessellation_craft', nodeOrder: 3, role: 'perfection' },
    { mythId: 'universal_symmetry_dance', nodeOrder: 4, role: 'universality' }
  ],
  'measurement_precision': [
    { mythId: 'egypt_rope_stretchers', nodeOrder: 1, role: 'practical_beginning' },
    { mythId: 'islamic_astrolabe_wisdom', nodeOrder: 2, role: 'technological_advancement' },
    { mythId: 'bridge_perspective_art', nodeOrder: 3, role: 'artistic_precision' }
  ],
  'circle_exploration': [
    { mythId: 'prehistoric_cave_spiral', nodeOrder: 1, role: 'natural_discovery' },
    { mythId: 'universal_circle_stories', nodeOrder: 2, role: 'cultural_universality' },
    { mythId: 'islamic_astrolabe_wisdom', nodeOrder: 3, role: 'mathematical_tool' }
  ]
};

// Myth connections (related stories)
export const MYTH_CONNECTION_DATA = {
  'prehistoric_first_count': [
    { relatedMythId: 'universal_circle_stories', connectionType: 'foundational_to', strength: 'strong' }
  ],
  'prehistoric_cave_spiral': [
    { relatedMythId: 'bridge_fibonacci_nature', connectionType: 'pattern_similarity', strength: 'strong' },
    { relatedMythId: 'greece_pentagram_discovery', connectionType: 'geometric_evolution', strength: 'medium' }
  ],
  'egypt_rope_stretchers': [
    { relatedMythId: 'mesopotamia_irrigation_grid', connectionType: 'practical_application', strength: 'strong' },
    { relatedMythId: 'islamic_algebra_gardens', connectionType: 'measurement_evolution', strength: 'medium' }
  ],
  'universal_circle_stories': [
    { relatedMythId: 'prehistoric_first_count', connectionType: 'builds_on', strength: 'strong' },
    { relatedMythId: 'islamic_astrolabe_wisdom', connectionType: 'technological_application', strength: 'strong' }
  ]
};

// Material culture connections
export const MYTH_MATERIAL_CULTURE_CONNECTIONS = {
  'prehistoric_cave_spiral': [1], // Lascaux cave paintings
  'mesopotamia_irrigation_grid': [2], // Cuneiform tablet
  'egypt_rope_stretchers': [3], // Egyptian measuring tools
  'egypt_pyramid_orientation': [4], // Giza pyramid complex
  'islamic_tessellation_craft': [6], // Alhambra geometric patterns
  'universal_circle_stories': [5] // Ancient wheels and pottery
};