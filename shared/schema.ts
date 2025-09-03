import { 
  pgTable, 
  text, 
  integer, 
  timestamp, 
  jsonb, 
  boolean, 
  decimal,
  varchar,
  serial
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

// ===== CULTURAL ERAS & HISTORICAL CONTEXT =====

export const culturalEras = pgTable('cultural_eras', {
  id: varchar('id', { length: 50 }).primaryKey(), // prehistory, egypt_indus, islamic_golden, modern
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  timeRange: varchar('time_range', { length: 100 }).notNull(),
  spatialComplexity: integer('spatial_complexity').notNull(), // SC0-SC5
  color: varchar('color', { length: 20 }).notNull(), // hex color for UI
  icon: varchar('icon', { length: 50 }).notNull(), // emoji or icon name
  sortOrder: integer('sort_order').notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

export const culturalArtifacts = pgTable('cultural_artifacts', {
  id: serial('id').primaryKey(),
  eraId: varchar('era_id', { length: 50 }).notNull().references(() => culturalEras.id),
  name: varchar('name', { length: 200 }).notNull(),
  description: text('description').notNull(),
  mathCore: text('math_core').notNull(), // Mathematical concept it represents
  modernStem: text('modern_stem').notNull(), // Modern STEM application
  imageUrl: varchar('image_url', { length: 500 }),
  sourceReference: text('source_reference'),
  gradeRelevance: jsonb('grade_relevance').notNull(), // ["K-1", "2-3"] etc
  geometricProperties: jsonb('geometric_properties').notNull(), // detailed properties
});

// ===== QUEST & BADGE SYSTEM =====

export const quests = pgTable('quests', {
  id: varchar('id', { length: 100 }).primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description').notNull(),
  domain: varchar('domain', { length: 50 }).notNull(), // symmetry, perspective, etc
  geometryAnchor: varchar('geometry_anchor', { length: 100 }).notNull(),
  culturalMotif: varchar('cultural_motif', { length: 100 }).notNull(),
  gradeBand: varchar('grade_band', { length: 10 }).notNull(),
  spatialComplexity: integer('spatial_complexity').notNull(),
  deliverable: text('deliverable').notNull(),
  proofSeed: text('proof_seed').notNull(),
  estimatedMinutes: integer('estimated_minutes').notNull(),
  prerequisites: jsonb('prerequisites').default([]), // quest IDs that must be completed first
  tasks: jsonb('tasks').notNull(), // array of task objects
  inputs: jsonb('inputs').default({}), // initial parameters for the quest
  badgesAwarded: jsonb('badges_awarded').default([]), // badge IDs awarded on completion
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const badges = pgTable('badges', {
  id: varchar('id', { length: 100 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  domain: varchar('domain', { length: 50 }).notNull(),
  tier: integer('tier').notNull(), // 1-4 progression
  icon: varchar('icon', { length: 50 }).notNull(),
  color: varchar('color', { length: 20 }).notNull(),
  requirements: jsonb('requirements').notNull(), // what's needed to earn it
  powers: jsonb('powers').default([]), // what abilities it unlocks
  isMetaBadge: boolean('is_meta_badge').notNull().default(false),
});

// ===== DRAWING SKILLS PROGRESSION =====

export const drawingSkills = pgTable('drawing_skills', {
  id: varchar('id', { length: 100 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(), // shapes_solids, perspective, proportion, etc
  gradeProgression: jsonb('grade_progression').notNull(), // progression by grade
  proofBridge: text('proof_bridge').notNull(), // how it connects to formal proofs
  metacognitivePrompts: jsonb('metacognitive_prompts').default([]),
  assessmentCriteria: jsonb('assessment_criteria').notNull(),
});

// ===== USER PROGRESS & ACHIEVEMENTS =====

export const userProgress = pgTable('user_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  questId: varchar('quest_id', { length: 100 }).notNull().references(() => quests.id),
  status: varchar('status', { length: 20 }).notNull(), // not_started, in_progress, completed, mastered
  currentTask: integer('current_task').default(0),
  startedAt: timestamp('started_at').defaultNow(),
  completedAt: timestamp('completed_at'),
  timeSpent: integer('time_spent').default(0), // seconds
  attempts: integer('attempts').default(0),
  artifacts: jsonb('artifacts').default([]), // submitted work/creations
  justifications: jsonb('justifications').default([]), // reasoning provided
  assessmentData: jsonb('assessment_data').default({}), // detailed metrics
});

export const userBadges = pgTable('user_badges', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  badgeId: varchar('badge_id', { length: 100 }).notNull().references(() => badges.id),
  earnedAt: timestamp('earned_at').notNull().defaultNow(),
  questId: varchar('quest_id', { length: 100 }).references(() => quests.id), // which quest earned it
  evidenceIds: jsonb('evidence_ids').default([]), // artifact IDs as evidence
});

export const skillAssessments = pgTable('skill_assessments', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  skillId: varchar('skill_id', { length: 100 }).notNull().references(() => drawingSkills.id),
  grade: varchar('grade', { length: 10 }).notNull(),
  proficiencyLevel: integer('proficiency_level').notNull(), // 1-5 scale
  assessedAt: timestamp('assessed_at').notNull().defaultNow(),
  assessorType: varchar('assessor_type', { length: 20 }).notNull(), // self, peer, teacher, system
  evidence: jsonb('evidence').default({}), // artifacts, rubric scores, etc
  notes: text('notes'),
});

// ===== ADAPTIVE ASSESSMENT & ANALYTICS =====

export const performanceMetrics = pgTable('performance_metrics', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  questId: varchar('quest_id', { length: 100 }).references(() => quests.id),
  metricType: varchar('metric_type', { length: 50 }).notNull(), // symmetry_latency_ms, vp_error_deg, etc
  value: decimal('value', { precision: 10, scale: 4 }).notNull(),
  context: jsonb('context').default({}), // additional context data
  recordedAt: timestamp('recorded_at').notNull().defaultNow(),
});

export const adaptiveInterventions = pgTable('adaptive_interventions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  triggerMetric: varchar('trigger_metric', { length: 50 }).notNull(),
  detectedIssue: text('detected_issue').notNull(),
  intervention: text('intervention').notNull(),
  deliveredAt: timestamp('delivered_at').notNull().defaultNow(),
  effectiveness: integer('effectiveness'), // 1-5 rating if assessed
});

// ===== TEAM & COLLABORATION =====

export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  teacherId: integer('teacher_id').references(() => users.id),
  classCode: varchar('class_code', { length: 20 }).unique(),
  description: text('description'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  isActive: boolean('is_active').notNull().default(true),
});

export const teamMembers = pgTable('team_members', {
  id: serial('id').primaryKey(),
  teamId: integer('team_id').notNull().references(() => teams.id),
  userId: integer('user_id').notNull().references(() => users.id),
  role: varchar('role', { length: 20 }).notNull().default('member'), // member, leader, collaborator
  joinedAt: timestamp('joined_at').notNull().defaultNow(),
});

export const collaborativeActivities = pgTable('collaborative_activities', {
  id: serial('id').primaryKey(),
  questId: varchar('quest_id', { length: 100 }).notNull().references(() => quests.id),
  teamId: integer('team_id').notNull().references(() => teams.id),
  status: varchar('status', { length: 20 }).notNull().default('active'), // active, completed, abandoned
  sharedArtifacts: jsonb('shared_artifacts').default([]),
  supportTokens: integer('support_tokens').default(0), // "Selfless Support" tokens
  synergyMultiplier: decimal('synergy_multiplier', { precision: 3, scale: 2 }).default('1.0'),
  startedAt: timestamp('started_at').notNull().defaultNow(),
  completedAt: timestamp('completed_at'),
});

// ===== CONTENT VERSIONING & PUBLISHING =====

export const contentVersions = pgTable('content_versions', {
  id: serial('id').primaryKey(),
  version: varchar('version', { length: 20 }).notNull(), // semantic versioning
  description: text('description').notNull(),
  changedTables: jsonb('changed_tables').default([]),
  migrationScript: text('migration_script'),
  publishedAt: timestamp('published_at').notNull().defaultNow(),
  isActive: boolean('is_active').notNull().default(true),
});

// ===== RELATIONSHIPS =====

export const usersRelations = relations(users, ({ many }) => ({
  progress: many(userProgress),
  badges: many(userBadges),
  assessments: many(skillAssessments),
  metrics: many(performanceMetrics),
  interventions: many(adaptiveInterventions),
  teamMemberships: many(teamMembers),
}));

export const questsRelations = relations(quests, ({ many }) => ({
  userProgress: many(userProgress),
  collaborativeActivities: many(collaborativeActivities),
  metrics: many(performanceMetrics),
}));

export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

export const culturalErasRelations = relations(culturalEras, ({ many }) => ({
  artifacts: many(culturalArtifacts),
}));

export const teamsRelations = relations(teams, ({ many, one }) => ({
  members: many(teamMembers),
  collaborativeActivities: many(collaborativeActivities),
  teacher: one(users, {
    fields: [teams.teacherId],
    references: [users.id],
  }),
}));

// ===== ZOD SCHEMAS =====

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  grade: true,
  role: true,
});

export const insertQuestSchema = createInsertSchema(quests);
export const insertBadgeSchema = createInsertSchema(badges);
export const insertUserProgressSchema = createInsertSchema(userProgress);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Quest = typeof quests.$inferSelect;
export type Badge = typeof badges.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;