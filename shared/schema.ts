import { 
  pgTable, 
  text, 
  integer, 
  timestamp, 
  jsonb, 
  boolean, 
  decimal,
  varchar,
  serial,
  primaryKey,
  index
} from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ===== CORE USER SYSTEM =====

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 255 }).notNull().unique(),
  email: varchar('email', { length: 255 }).unique(),
  grade: varchar('grade', { length: 10 }).notNull(), // K-1, 2-3, 4-5, 6-8
  role: varchar('role', { length: 20 }).notNull().default('student'), // student, teacher, admin
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  lastActive: timestamp('last_active').defaultNow(),
  preferences: jsonb('preferences').default({}), // UI preferences, accessibility settings
});

// ===== CULTURAL PERIODS & IMMERSIVE SETTINGS =====

export const culturalPeriods = pgTable('cultural_periods', {
  id: varchar('id', { length: 50 }).primaryKey(), // mesopotamia, ancient_egypt, islamic_golden_age, renaissance
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  timeRange: varchar('time_range', { length: 100 }).notNull(),
  location: varchar('location', { length: 100 }).notNull(),
  
  // Aesthetic & Cultural Identity
  colorPalette: jsonb('color_palette').notNull(), // primary, secondary, accent colors
  visualStyle: varchar('visual_style', { length: 100 }).notNull(), // art style descriptor
  culturalAesthetic: text('cultural_aesthetic').notNull(), // what defined their visual culture
  
  // Spatial Complexity Range for this period
  spatialComplexityMin: integer('spatial_complexity_min').notNull(), // SC0-SC5
  spatialComplexityMax: integer('spatial_complexity_max').notNull(),
  
  // Immersion Assets
  backgroundMusic: varchar('background_music', { length: 500 }),
  ambientSounds: jsonb('ambient_sounds').default([]), // array of sound file URLs
  primaryImages: jsonb('primary_images').notNull(), // hero images for the period
  
  sortOrder: integer('sort_order').notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

// ===== MYTHS & NARRATIVE FRAMEWORK =====

export const myths = pgTable('myths', {
  id: varchar('id', { length: 100 }).primaryKey(),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  title: varchar('title', { length: 200 }).notNull(),
  
  // Myth Content
  fullStory: text('full_story').notNull(), // complete myth text
  summary: text('summary').notNull(), // shorter version for overview
  moralLesson: text('moral_lesson').notNull(), // what the myth teaches
  
  // Mathematical Connection
  mathematicalTheme: varchar('mathematical_theme', { length: 100 }).notNull(), // symmetry, proportion, etc
  spatialComplexity: integer('spatial_complexity').notNull(),
  geometricConcepts: jsonb('geometric_concepts').notNull(), // array of concepts it teaches
  
  // Narrative Archetype
  archetype: varchar('archetype', { length: 50 }).notNull(), // invention, cunning, social_problem, heroism, etc
  mainCharacters: jsonb('main_characters').notNull(), // character names and roles
  keyThemes: jsonb('key_themes').notNull(), // recurring themes
  
  // Story Assets
  illustrationUrls: jsonb('illustration_urls').default([]),
  narrativeAudio: varchar('narrative_audio', { length: 500 }),
  videoUrl: varchar('video_url', { length: 500 }),
  
  gradeAppropriate: jsonb('grade_appropriate').notNull(), // ["K-1", "2-3"] etc
  estimatedReadingTime: integer('estimated_reading_time'), // minutes
});

// ===== ENHANCED MYTH SYSTEM: MOTIFS & CONNECTIONS =====

// Motifs for connecting myths across cultures
export const motifs = pgTable('motifs', {
  id: varchar('id', { length: 50 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  geometricTags: jsonb('geometric_tags').notNull(), // geometric concepts
  mathematicalConcepts: jsonb('mathematical_concepts').notNull(),
  universalPattern: text('universal_pattern').notNull(), // what this represents universally
  spatialComplexityRange: jsonb('spatial_complexity_range').notNull(), // min/max SC levels
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Junction table: myths to motifs (many-to-many)
export const mythMotifs = pgTable('myth_motifs', {
  mythId: varchar('myth_id', { length: 100 }).notNull().references(() => myths.id, { onDelete: 'cascade' }),
  motifId: varchar('motif_id', { length: 50 }).notNull().references(() => motifs.id, { onDelete: 'cascade' }),
  prominence: integer('prominence').notNull().default(1), // 1-5 how central this motif is
  manifestation: text('manifestation').notNull(), // how this motif appears in this specific myth
}, (table) => ({
  pk: primaryKey({ columns: [table.mythId, table.motifId] }),
}));

// Narrative arcs that span across cultures and complexity levels
export const narrativeArcs = pgTable('narrative_arcs', {
  id: varchar('id', { length: 50 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  drivingTheme: varchar('driving_theme', { length: 100 }).notNull(),
  startingSpatialComplexity: integer('starting_spatial_complexity').notNull(),
  endingSpatialComplexity: integer('ending_spatial_complexity').notNull(),
  educationalObjective: text('educational_objective').notNull(),
  mathematicalProgression: text('mathematical_progression').notNull(), // how math concepts evolve
  culturalEvolution: text('cultural_evolution').notNull(), // how cultures developed this
  isActive: boolean('is_active').default(true).notNull(),
});

// Junction table: myths to narrative arcs with ordering
export const arcMythNodes = pgTable('arc_myth_nodes', {
  arcId: varchar('arc_id', { length: 50 }).notNull().references(() => narrativeArcs.id, { onDelete: 'cascade' }),
  mythId: varchar('myth_id', { length: 100 }).notNull().references(() => myths.id, { onDelete: 'cascade' }),
  nodeOrder: integer('node_order').notNull(),
  transitionNarrative: text('transition_narrative'), // Story connecting to next myth
  spatialComplexityGrowth: text('spatial_complexity_growth'), // How SC evolves at this step
}, (table) => ({
  pk: primaryKey({ columns: [table.arcId, table.mythId] }),
  orderIdx: index('arc_nodes_order_idx').on(table.arcId, table.nodeOrder),
}));

// Cross-cultural myth relationships
export const mythConnections = pgTable('myth_connections', {
  sourceMythId: varchar('source_myth_id', { length: 100 }).notNull().references(() => myths.id, { onDelete: 'cascade' }),
  targetMythId: varchar('target_myth_id', { length: 100 }).notNull().references(() => myths.id, { onDelete: 'cascade' }),
  relationshipType: varchar('relationship_type', { length: 20 }).notNull(), // 'variant', 'influence', 'parallel', 'evolution'
  description: text('description').notNull(),
  strength: integer('strength').notNull().default(1), // 1-5 scale of connection strength
  evidenceType: varchar('evidence_type', { length: 20 }).notNull(), // 'historical', 'thematic', 'structural'
}, (table) => ({
  pk: primaryKey({ columns: [table.sourceMythId, table.targetMythId] }),
}));

// Junction table: myths to material culture (many-to-many)
export const mythMaterialCulture = pgTable('myth_material_culture', {
  mythId: varchar('myth_id', { length: 100 }).notNull().references(() => myths.id, { onDelete: 'cascade' }),
  materialCultureId: integer('material_culture_id').notNull().references(() => materialCulture.id, { onDelete: 'cascade' }),
  relationType: varchar('relation_type', { length: 20 }).notNull(), // 'featured', 'inspired', 'symbolic', 'created_for'
  narrativeRole: text('narrative_role'), // How the artifact appears in the story
  symbolismLevel: integer('symbolism_level').default(1), // 1-5 how symbolic vs literal
}, (table) => ({
  pk: primaryKey({ columns: [table.mythId, table.materialCultureId] }),
}));

// ===== MATERIAL CULTURE & ARTIFACTS =====

export const materialCulture = pgTable('material_culture', {
  id: serial('id').primaryKey(),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  
  // Artifact Details
  name: varchar('name', { length: 200 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(), // tool, building, artwork, textile, pottery, etc
  description: text('description').notNull(),
  significance: text('significance').notNull(), // why it matters culturally/mathematically
  
  // Visual Assets
  primaryImageUrl: varchar('primary_image_url', { length: 500 }),
  additionalImages: jsonb('additional_images').default([]),
  threeDModelUrl: varchar('three_d_model_url', { length: 500 }),
  virtualTourUrl: varchar('virtual_tour_url', { length: 500 }),
  
  // Mathematical Properties
  geometricFeatures: jsonb('geometric_features').notNull(), // specific geometric elements
  spatialComplexity: integer('spatial_complexity').notNull(),
  mathematicalConcepts: jsonb('mathematical_concepts').notNull(),
  
  // Cultural Context
  creationPurpose: text('creation_purpose').notNull(), // why it was made
  socialSignificance: text('social_significance').notNull(), // role in society
  craftingTechniques: jsonb('crafting_techniques').default([]),
  
  // Discovery & Provenance
  discoveryLocation: varchar('discovery_location', { length: 200 }),
  currentLocation: varchar('current_location', { length: 200 }),
  dateCreated: varchar('date_created', { length: 100 }),
  sourceReference: text('source_reference'),
});

// ===== RULERS, KINGS & HISTORICAL FIGURES =====

export const historicalFigures = pgTable('historical_figures', {
  id: serial('id').primaryKey(),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  
  name: varchar('name', { length: 200 }).notNull(),
  title: varchar('title', { length: 100 }).notNull(), // Pharaoh, King, Scholar, Architect, etc
  lifespan: varchar('lifespan', { length: 100 }),
  
  // Their Story
  biography: text('biography').notNull(),
  achievements: jsonb('achievements').notNull(), // major accomplishments
  mathematicalContributions: jsonb('mathematical_contributions').default([]),
  
  // Visual Representation
  portraitUrl: varchar('portrait_url', { length: 500 }),
  artifactsCreated: jsonb('artifacts_created').default([]), // references to material_culture
  
  // Narrative Role
  mythsConnected: jsonb('myths_connected').default([]), // which myths mention them
  personalityTraits: jsonb('personality_traits').default([]), // cunning, wise, inventive, etc
  storiesOfWisdom: jsonb('stories_of_wisdom').default([]), // specific anecdotes
});

// ===== SPATIAL COMPLEXITY: THE UNIFIED BACKBONE =====

export const spatialComplexityLevels = pgTable('spatial_complexity_levels', {
  level: integer('level').primaryKey(), // SC0, SC1, SC2, SC3, SC4, SC5
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  
  // Mathematical Dimension
  mathematicalConcepts: jsonb('mathematical_concepts').notNull(), // core math ideas at this level
  cognitiveSkills: jsonb('cognitive_skills').notNull(), // spatial reasoning abilities
  proofReadiness: text('proof_readiness').notNull(), // how this prepares for formal reasoning
  
  // Artistic Dimension  
  artisticTechniques: jsonb('artistic_techniques').notNull(), // drawing/visual skills at this level
  visualElements: jsonb('visual_elements').notNull(), // what students can perceive/create
  aestheticPrinciples: jsonb('aesthetic_principles').notNull(), // beauty, balance, proportion concepts
  
  // Cultural Expression
  culturalManifestations: jsonb('cultural_manifestations').notNull(), // how this level appears in different cultures
  
  // Progression Pathways
  prerequisiteLevels: jsonb('prerequisite_levels').default([]),
  nextLevelUnlocks: jsonb('next_level_unlocks').default([]),
  masteryIndicators: jsonb('mastery_indicators').notNull(), // how we know student has mastered this level
});

// ===== LESSON COMPONENTS & UNIFIED EXPERIENCES =====

export const lessonComponents = pgTable('lesson_components', {
  id: serial('id').primaryKey(),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  
  // Core Lesson Info - SPATIAL COMPLEXITY CENTERED
  title: varchar('title', { length: 200 }).notNull(),
  spatialComplexity: integer('spatial_complexity').notNull().references(() => spatialComplexityLevels.level),
  
  // Twin Learning Objectives (Math + Art unified through spatial complexity)
  mathematicalObjective: text('mathematical_objective').notNull(),
  artisticObjective: text('artistic_objective').notNull(),
  unifiedLearningGoal: text('unified_learning_goal').notNull(), // how math and art connect through spatial thinking
  
  estimatedDuration: integer('estimated_duration').notNull(), // minutes
  
  // Narrative Elements
  primaryMythId: varchar('primary_myth_id', { length: 100 }).references(() => myths.id),
  secondaryMythIds: jsonb('secondary_myth_ids').default([]), // supporting stories
  historicalFigureIds: jsonb('historical_figure_ids').default([]),
  
  // Material Culture
  featuredArtifacts: jsonb('featured_artifacts').default([]), // material_culture IDs
  immersionAssets: jsonb('immersion_assets').default({}), // images, videos, sounds
  
  // Unified Math+Art Focus through Spatial Complexity
  spatialThinkingChallenges: jsonb('spatial_thinking_challenges').notNull(), // problems that require both math and art reasoning
  artisticCreationTasks: jsonb('artistic_creation_tasks').notNull(), // art projects that embody the mathematical concepts
  mathematicalAnalysisTasks: jsonb('mathematical_analysis_tasks').notNull(), // math problems rooted in the artistic creation
  
  // Progression and Mastery
  spatialComplexityDemonstration: text('spatial_complexity_demonstration').notNull(), // how students show mastery of this SC level
  crossDisciplinaryConnections: jsonb('cross_disciplinary_connections').notNull(), // explicit links between math and art
  
  // Experience Design
  openingHook: text('opening_hook').notNull(), // how to start the lesson engagingly
  culturalImmersion: jsonb('cultural_immersion').notNull(), // setting the scene
  problemScenario: text('problem_scenario').notNull(), // the challenge to solve
  reflectionPrompts: jsonb('reflection_prompts').default([]),
  
  gradeLevel: varchar('grade_level', { length: 10 }).notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

// ===== SPATIAL COMPLEXITY ACHIEVEMENTS =====

export const spatialComplexityAchievements = pgTable('spatial_complexity_achievements', {
  id: varchar('id', { length: 100 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  symbol: varchar('symbol', { length: 10 }).notNull(), // visual representation
  description: text('description').notNull(),
  
  spatialComplexityLevel: integer('spatial_complexity_level').notNull().references(() => spatialComplexityLevels.level),
  
  // Dual Nature: Math AND Art
  mathematicalComponent: text('mathematical_component').notNull(), // the math skill/concept
  artisticComponent: text('artistic_component').notNull(), // the art skill/technique
  unifiedMastery: text('unified_mastery').notNull(), // how they work together
  
  // Visual and Cultural Expression
  culturalExamples: jsonb('cultural_examples').notNull(), // how this appears across cultures
  visualRepresentation: varchar('visual_representation', { length: 500 }),
  
  // Unlock Criteria
  masteryDemonstration: jsonb('mastery_demonstration').notNull(), // what students must show
  peerValidationRequired: boolean('peer_validation_required').default(false),
  
  // Progression
  prerequisiteAchievements: jsonb('prerequisite_achievements').default([]),
  unlocksAchievements: jsonb('unlocks_achievements').default([]),
  enablesActivities: jsonb('enables_activities').default([]), // what new lessons this opens
});

// ===== USER PROGRESS & JOURNEY =====

export const userProgress = pgTable('user_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Current Position in Journey
  currentPeriodId: varchar('current_period_id', { length: 50 }).references(() => culturalPeriods.id),
  currentSpatialComplexity: integer('current_spatial_complexity').default(0),
  
  // Period Progress
  periodsCompleted: jsonb('periods_completed').default([]),
  periodsUnlocked: jsonb('periods_unlocked').default(['mesopotamia']), // start with first period
  
  lastActivityAt: timestamp('last_activity_at').defaultNow(),
});

export const lessonProgress = pgTable('lesson_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  lessonId: integer('lesson_id').notNull().references(() => lessonComponents.id),
  
  status: varchar('status', { length: 20 }).notNull().default('not_started'), // not_started, in_progress, completed, mastered
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  timeSpent: integer('time_spent').default(0), // seconds
  
  // Student Work
  artifacts: jsonb('artifacts').default([]), // what they created
  reflections: jsonb('reflections').default([]), // their thoughts and insights
  peerInteractions: jsonb('peer_interactions').default([]),
  
  // Assessment
  skillDemonstration: jsonb('skill_demonstration').default({}),
  geometricElementsEarned: jsonb('geometric_elements_earned').default([]),
  masteryLevel: decimal('mastery_level', { precision: 3, scale: 2 }).default('0.0'),
});

export const userSpatialComplexityProgress = pgTable('user_spatial_complexity_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  spatialComplexityLevel: integer('spatial_complexity_level').notNull().references(() => spatialComplexityLevels.level),
  
  // Current Status
  status: varchar('status', { length: 20 }).notNull().default('locked'), // locked, unlocked, in_progress, mastered
  masteryLevel: decimal('mastery_level', { precision: 3, scale: 2 }).default('0.0'),
  
  // Evidence from Both Domains
  mathematicalDemonstrations: jsonb('mathematical_demonstrations').default([]),
  artisticCreations: jsonb('artistic_creations').default([]),
  unifiedProjects: jsonb('unified_projects').default([]), // work that shows both math and art mastery
  
  // Validation and Recognition
  peerValidations: jsonb('peer_validations').default([]),
  teacherValidations: jsonb('teacher_validations').default([]),
  
  // Achievement Tracking
  achievementsEarned: jsonb('achievements_earned').default([]),
  milestonesReached: jsonb('milestones_reached').default([]),
  
  lastActivityAt: timestamp('last_activity_at').defaultNow(),
  masteredAt: timestamp('mastered_at'),
});

export const userAchievements = pgTable('user_achievements', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  achievementId: varchar('achievement_id', { length: 100 }).notNull().references(() => spatialComplexityAchievements.id),
  
  earnedAt: timestamp('earned_at').notNull().defaultNow(),
  lessonId: integer('lesson_id').references(() => lessonComponents.id),
  
  // Evidence Portfolio
  mathematicalEvidence: jsonb('mathematical_evidence').default([]),
  artisticEvidence: jsonb('artistic_evidence').default([]),
  reflectionEvidence: jsonb('reflection_evidence').default([]),
  
  validationStatus: varchar('validation_status', { length: 20 }).default('pending'), // pending, validated, challenged
});

// ===== RPG QUEST SYSTEM =====

export const questTypes = pgTable('quest_types', {
  id: varchar('id', { length: 50 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  icon: varchar('icon', { length: 10 }).notNull(),
  color: varchar('color', { length: 20 }).notNull(),
});

export const userQuests = pgTable('user_quests', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  lessonId: integer('lesson_id').references(() => lessonComponents.id),
  
  // Quest Details
  questType: varchar('quest_type', { length: 50 }).notNull().references(() => questTypes.id),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description').notNull(),
  
  // RPG Elements
  xpReward: integer('xp_reward').notNull().default(100),
  difficultyLevel: integer('difficulty_level').notNull().default(1),
  estimatedTime: integer('estimated_time').notNull(), // minutes
  
  // Progress Tracking
  status: varchar('status', { length: 20 }).notNull().default('available'), // available, in_progress, completed, mastered
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  xpEarned: integer('xp_earned').default(0),
  
  // Pattern Recognition
  patternFamily: varchar('pattern_family', { length: 50 }), // repetition, symmetry, sequence, transformation
  insightMoments: jsonb('insight_moments').default([]),
  
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const userBadges = pgTable('user_badges', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  badgeId: varchar('badge_id', { length: 100 }).notNull(),
  
  // Badge Details
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  icon: varchar('icon', { length: 10 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(), // era, skill, insight, mastery
  
  // Achievement Context
  earnedFrom: varchar('earned_from', { length: 100 }), // quest that triggered this badge
  culturalPeriod: varchar('cultural_period', { length: 50 }).references(() => culturalPeriods.id),
  spatialComplexityLevel: integer('spatial_complexity_level').references(() => spatialComplexityLevels.level),
  
  // Evidence
  evidenceArtifacts: jsonb('evidence_artifacts').default([]),
  insightDescription: text('insight_description'),
  
  earnedAt: timestamp('earned_at').notNull().defaultNow(),
});

export const userXpHistory = pgTable('user_xp_history', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  questId: integer('quest_id').references(() => userQuests.id),
  
  xpEarned: integer('xp_earned').notNull(),
  source: varchar('source', { length: 100 }).notNull(), // quest_completion, insight_moment, peer_help, etc
  description: text('description'),
  
  earnedAt: timestamp('earned_at').notNull().defaultNow(),
});

// ===== PATTERN CLUSTERING SYSTEM =====

export const patternClusters = pgTable('pattern_clusters', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Cluster Details
  name: varchar('name', { length: 100 }).notNull(),
  patternType: varchar('pattern_type', { length: 50 }).notNull(), // repetition, symmetry, sequence, transformation
  description: text('description'),
  
  // Visual Properties
  color: varchar('color', { length: 20 }).notNull(),
  position: jsonb('position').notNull(), // x, y coordinates on clustering board
  
  // Analytics
  questCount: integer('quest_count').default(0),
  completionRate: decimal('completion_rate', { precision: 3, scale: 2 }).default('0.0'),
  
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const patternClusterQuests = pgTable('pattern_cluster_quests', {
  id: serial('id').primaryKey(),
  clusterId: integer('cluster_id').notNull().references(() => patternClusters.id),
  questId: integer('quest_id').notNull().references(() => userQuests.id),
  
  // Clustering Analytics
  confidenceLevel: decimal('confidence_level', { precision: 3, scale: 2 }).notNull(), // how sure student is about this grouping
  addedAt: timestamp('added_at').notNull().defaultNow(),
});

export const patternInsights = pgTable('pattern_insights', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Insight Details
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description').notNull(),
  insightType: varchar('insight_type', { length: 50 }).notNull(), // pattern_recognition, problem_application, creative_extension, cultural_connection, modern_relevance
  
  // Context
  triggeredBy: integer('triggered_by').references(() => userQuests.id), // which quest sparked this insight
  relatedPatterns: jsonb('related_patterns').default([]),
  culturalConnections: jsonb('cultural_connections').default([]),
  
  // Student Expression
  studentReflection: text('student_reflection'),
  createdArtifacts: jsonb('created_artifacts').default([]),
  
  discoveredAt: timestamp('discovered_at').notNull().defaultNow(),
});

// ===== HISTORICAL TIMELINE SYSTEM =====

export const historicalMilestones = pgTable('historical_milestones', {
  id: serial('id').primaryKey(),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  
  // Milestone Details
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description').notNull(),
  yearBCE: integer('year_bce'), // negative for CE, positive for BCE
  significance: text('significance').notNull(),
  
  // Pattern Evolution
  patternInnovation: varchar('pattern_innovation', { length: 100 }).notNull(), // what pattern breakthrough happened
  prerequisitePatterns: jsonb('prerequisite_patterns').default([]),
  enabledPatterns: jsonb('enabled_patterns').default([]),
  
  // Visual Timeline Properties
  timelinePosition: integer('timeline_position').notNull(), // order on timeline
  iconUrl: varchar('icon_url', { length: 500 }),
  color: varchar('color', { length: 20 }).notNull(),
  
  isActive: boolean('is_active').notNull().default(true),
});

export const timelineQuests = pgTable('timeline_quests', {
  id: serial('id').primaryKey(),
  milestoneId: integer('milestone_id').notNull().references(() => historicalMilestones.id),
  questId: integer('quest_id').notNull().references(() => userQuests.id),
  
  // Unlock System
  unlockRequirements: jsonb('unlock_requirements').notNull(), // what must be completed first
  isUnlocked: boolean('is_unlocked').notNull().default(false),
  
  // Timeline Position
  displayOrder: integer('display_order').notNull(),
});

export const userTimelineProgress = pgTable('user_timeline_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Current Position
  currentMilestone: integer('current_milestone').references(() => historicalMilestones.id),
  currentEra: varchar('current_era', { length: 50 }).references(() => culturalPeriods.id),
  
  // Progress Tracking
  milestonesCompleted: jsonb('milestones_completed').default([]),
  patternContinuityMastery: jsonb('pattern_continuity_mastery').default({}), // which patterns student can trace across eras
  
  // Journey Analytics
  totalQuestsCompleted: integer('total_quests_completed').default(0),
  crossEraConnections: jsonb('cross_era_connections').default([]), // insights that bridge multiple periods
  
  lastTimelineActivity: timestamp('last_timeline_activity').defaultNow(),
});

// ===== ANALYTICS & ADAPTATION =====

export const culturalEngagement = pgTable('cultural_engagement', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  periodId: varchar('period_id', { length: 50 }).notNull().references(() => culturalPeriods.id),
  
  // Engagement Metrics
  timeSpentImmersed: integer('time_spent_immersed').default(0), // seconds
  artifactsExplored: jsonb('artifacts_explored').default([]),
  mythsRead: jsonb('myths_read').default([]),
  figuresStudied: jsonb('figures_studied').default([]),
  
  // Cultural Connection
  favoriteAspects: jsonb('favorite_aspects').default([]),
  culturalInsights: jsonb('cultural_insights').default([]),
  crossCulturalConnections: jsonb('cross_cultural_connections').default([]),
  
  recordedAt: timestamp('recorded_at').notNull().defaultNow(),
});

// ===== COMPREHENSIVE PROGRESS TRACKING =====

// Overall student progress with enhanced tracking
export const studentProgress = pgTable('student_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Overall Progress Metrics
  totalXp: integer('total_xp').notNull().default(0),
  currentLevel: integer('current_level').notNull().default(1),
  overallMastery: decimal('overall_mastery', { precision: 3, scale: 2 }).default('0.0'),
  
  // Era Progress
  erasCompleted: jsonb('eras_completed').default([]),
  currentEraId: varchar('current_era_id', { length: 50 }).references(() => culturalPeriods.id),
  eraProgressPercentage: jsonb('era_progress_percentage').default({}), // {mesopotamia: 75, ancient_egypt: 50, ...}
  
  // Time Tracking
  totalTimeSpent: integer('total_time_spent').default(0), // seconds
  lastActiveAt: timestamp('last_active_at').defaultNow(),
  streakDays: integer('streak_days').default(0),
  
  // Learning Style Indicators
  preferredLearningStyle: varchar('preferred_learning_style', { length: 50 }),
  strongestSkillArea: varchar('strongest_skill_area', { length: 100 }),
  
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  userIdx: index('student_progress_user_idx').on(table.userId),
}));

// Track mastery of specific geometric skills
export const skillMastery = pgTable('skill_mastery', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Skill Identification
  skillName: varchar('skill_name', { length: 100 }).notNull(),
  skillCategory: varchar('skill_category', { length: 50 }).notNull(), // pattern_recognition, spatial_reasoning, etc.
  spatialComplexityLevel: integer('spatial_complexity_level').notNull().references(() => spatialComplexityLevels.level),
  
  // Mastery Tracking
  masteryLevel: decimal('mastery_level', { precision: 3, scale: 2 }).notNull().default('0.0'), // 0-1 scale
  practiceAttempts: integer('practice_attempts').default(0),
  successfulAttempts: integer('successful_attempts').default(0),
  
  // Evidence of Mastery
  demonstrations: jsonb('demonstrations').default([]), // array of work samples
  lastPracticed: timestamp('last_practiced'),
  masteredAt: timestamp('mastered_at'),
  
  // Rubric Scores (6 dimensions)
  structuralAccuracy: decimal('structural_accuracy', { precision: 3, scale: 2 }).default('0.0'),
  representationalFlexibility: decimal('representational_flexibility', { precision: 3, scale: 2 }).default('0.0'),
  proceduralFluency: decimal('procedural_fluency', { precision: 3, scale: 2 }).default('0.0'),
  conceptualUnderstanding: decimal('conceptual_understanding', { precision: 3, scale: 2 }).default('0.0'),
  strategicCompetence: decimal('strategic_competence', { precision: 3, scale: 2 }).default('0.0'),
  adaptiveReasoning: decimal('adaptive_reasoning', { precision: 3, scale: 2 }).default('0.0'),
  
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  userSkillIdx: index('skill_mastery_user_skill_idx').on(table.userId, table.skillName),
}));

// Assessment attempts and scores
export const assessments = pgTable('assessments', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  lessonId: integer('lesson_id').references(() => lessonComponents.id),
  
  // Assessment Details
  assessmentType: varchar('assessment_type', { length: 50 }).notNull(), // formative, summative, diagnostic, era_synthesis
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  
  // Scoring
  totalScore: decimal('total_score', { precision: 5, scale: 2 }).notNull(),
  maxScore: decimal('max_score', { precision: 5, scale: 2 }).notNull(),
  percentageScore: decimal('percentage_score', { precision: 5, scale: 2 }).notNull(),
  
  // Rubric Dimensions (6 assessment criteria)
  rubricScores: jsonb('rubric_scores').notNull().default({}), // {structural_accuracy: 0.8, ...}
  
  // Performance Details
  questionsAnswered: jsonb('questions_answered').default([]),
  timeSpent: integer('time_spent'), // seconds
  attempts: integer('attempts').default(1),
  
  // Feedback
  feedback: text('feedback'),
  strengths: jsonb('strengths').default([]),
  areasForImprovement: jsonb('areas_for_improvement').default([]),
  
  completedAt: timestamp('completed_at').notNull().defaultNow(),
}, (table) => ({
  userAssessmentIdx: index('assessments_user_idx').on(table.userId),
}));

// Enhanced badges with curriculum-specific names
export const badgesEarned = pgTable('badges_earned', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Badge Identity (using curriculum names)
  badgeName: varchar('badge_name', { length: 100 }).notNull(), // Boundary Tamer, Symmetry Seer, etc.
  badgeId: varchar('badge_id', { length: 100 }).notNull(),
  badgeCategory: varchar('badge_category', { length: 50 }).notNull(), // era, skill, achievement, mastery
  
  // Badge Details
  description: text('description').notNull(),
  iconUrl: varchar('icon_url', { length: 500 }),
  rarity: varchar('rarity', { length: 20 }).default('common'), // common, rare, epic, legendary
  
  // Unlock Criteria Met
  criteriaType: varchar('criteria_type', { length: 50 }).notNull(), // skill_mastery, quest_completion, etc.
  criteriaDetails: jsonb('criteria_details').default({}),
  
  // Context
  eraId: varchar('era_id', { length: 50 }).references(() => culturalPeriods.id),
  spatialComplexityLevel: integer('spatial_complexity_level').references(() => spatialComplexityLevels.level),
  
  earnedAt: timestamp('earned_at').notNull().defaultNow(),
  displayOrder: integer('display_order').default(0),
}, (table) => ({
  userBadgeIdx: index('badges_earned_user_idx').on(table.userId),
}));

// Detailed learning trajectory tracking
export const learningTrajectory = pgTable('learning_trajectory', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  
  // Interaction Details
  interactionType: varchar('interaction_type', { length: 50 }).notNull(), // lesson_view, quest_start, artifact_explore, etc.
  interactionTarget: varchar('interaction_target', { length: 200 }).notNull(), // what was interacted with
  interactionContext: jsonb('interaction_context').default({}), // additional context data
  
  // Learning Context
  lessonId: integer('lesson_id').references(() => lessonComponents.id),
  questId: integer('quest_id').references(() => userQuests.id),
  periodId: varchar('period_id', { length: 50 }).references(() => culturalPeriods.id),
  spatialComplexityLevel: integer('spatial_complexity_level'),
  
  // Performance Data
  success: boolean('success'),
  errorsMade: jsonb('errors_made').default([]),
  hintsUsed: integer('hints_used').default(0),
  timeOnTask: integer('time_on_task'), // seconds
  
  // Learning Analytics
  engagementLevel: varchar('engagement_level', { length: 20 }), // low, medium, high
  difficultyPerception: varchar('difficulty_perception', { length: 20 }), // too_easy, appropriate, challenging, too_hard
  learningGain: decimal('learning_gain', { precision: 3, scale: 2 }), // estimated learning improvement
  
  // Session Info
  sessionId: varchar('session_id', { length: 100 }),
  deviceType: varchar('device_type', { length: 50 }),
  
  recordedAt: timestamp('recorded_at').notNull().defaultNow(),
}, (table) => ({
  userTrajIdx: index('learning_trajectory_user_idx').on(table.userId),
  timeIdx: index('learning_trajectory_time_idx').on(table.recordedAt),
}));

// ===== RELATIONSHIPS =====

export const usersRelations = relations(users, ({ many, one }) => ({
  progress: one(userProgress),
  lessonProgress: many(lessonProgress),
  spatialComplexityProgress: many(userSpatialComplexityProgress),
  achievements: many(userAchievements),
  culturalEngagement: many(culturalEngagement),
  
  // RPG Quest System
  quests: many(userQuests),
  badges: many(userBadges),
  xpHistory: many(userXpHistory),
  
  // Pattern Clustering
  patternClusters: many(patternClusters),
  patternInsights: many(patternInsights),
  
  // Timeline Progress
  timelineProgress: one(userTimelineProgress),
  
  // Enhanced Progress Tracking
  studentProgress: one(studentProgress),
  skillMastery: many(skillMastery),
  assessments: many(assessments),
  badgesEarned: many(badgesEarned),
  learningTrajectory: many(learningTrajectory),
}));

export const culturalPeriodsRelations = relations(culturalPeriods, ({ many }) => ({
  myths: many(myths),
  materialCulture: many(materialCulture),
  historicalFigures: many(historicalFigures),
  lessonComponents: many(lessonComponents),
}));

export const mythsRelations = relations(myths, ({ one, many }) => ({
  period: one(culturalPeriods, {
    fields: [myths.periodId],
    references: [culturalPeriods.id],
  }),
  lessonComponents: many(lessonComponents),
}));

export const spatialComplexityLevelsRelations = relations(spatialComplexityLevels, ({ many }) => ({
  lessons: many(lessonComponents),
  achievements: many(spatialComplexityAchievements),
  userProgress: many(userSpatialComplexityProgress),
}));

export const lessonComponentsRelations = relations(lessonComponents, ({ one, many }) => ({
  period: one(culturalPeriods, {
    fields: [lessonComponents.periodId],
    references: [culturalPeriods.id],
  }),
  spatialComplexityLevel: one(spatialComplexityLevels, {
    fields: [lessonComponents.spatialComplexity],
    references: [spatialComplexityLevels.level],
  }),
  primaryMyth: one(myths, {
    fields: [lessonComponents.primaryMythId],
    references: [myths.id],
  }),
  progress: many(lessonProgress),
}));

export const spatialComplexityAchievementsRelations = relations(spatialComplexityAchievements, ({ one, many }) => ({
  spatialComplexityLevel: one(spatialComplexityLevels, {
    fields: [spatialComplexityAchievements.spatialComplexityLevel],
    references: [spatialComplexityLevels.level],
  }),
  userAchievements: many(userAchievements),
}));

// ===== ZOD SCHEMAS =====

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  grade: true,
  role: true,
});

export const insertLessonComponentSchema = createInsertSchema(lessonComponents);
export const insertMythSchema = createInsertSchema(myths);
export const insertMaterialCultureSchema = createInsertSchema(materialCulture);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type CulturalPeriod = typeof culturalPeriods.$inferSelect;
export type Myth = typeof myths.$inferSelect;
export type MaterialCulture = typeof materialCulture.$inferSelect;
export type LessonComponent = typeof lessonComponents.$inferSelect;
export type SpatialComplexityLevel = typeof spatialComplexityLevels.$inferSelect;
export type SpatialComplexityAchievement = typeof spatialComplexityAchievements.$inferSelect;
export type UserSpatialComplexityProgress = typeof userSpatialComplexityProgress.$inferSelect;
export type StudentProgress = typeof studentProgress.$inferSelect;
export type SkillMastery = typeof skillMastery.$inferSelect;
export type Assessment = typeof assessments.$inferSelect;
export type BadgeEarned = typeof badgesEarned.$inferSelect;
export type LearningTrajectory = typeof learningTrajectory.$inferSelect;