import { db } from './db';
import { 
  questTypes,
  historicalMilestones,
  userQuests,
  userBadges
} from '../shared/schema';

export async function seedRPGQuestSystem() {
  console.log('🎮 Seeding RPG Quest System...');

  // ===== QUEST TYPES =====
  await db.insert(questTypes).values([
    {
      id: 'discovery',
      name: 'Discovery Quest',
      description: 'Explore and identify patterns in nature, art, or culture',
      icon: '🔍',
      color: '#4CAF50'
    },
    {
      id: 'build',
      name: 'Build Quest',
      description: 'Create something using geometric or artistic principles',
      icon: '🔨',
      color: '#FF9800'
    },
    {
      id: 'reflect',
      name: 'Reflection Quest',
      description: 'Think deeply about connections between patterns and meaning',
      icon: '💭',
      color: '#9C27B0'
    },
    {
      id: 'insight',
      name: 'Insight Quest',
      description: 'Have a breakthrough moment connecting different concepts',
      icon: '⚡',
      color: '#FFD700'
    },
    {
      id: 'synthesis',
      name: 'Synthesis Quest',
      description: 'Combine patterns from different eras or cultures',
      icon: '🌀',
      color: '#2196F3'
    }
  ]);

  // ===== HISTORICAL MILESTONES =====
  await db.insert(historicalMilestones).values([
    {
      periodId: 'prehistory',
      title: 'First Cave Paintings',
      description: 'Humans create the first intentional artistic marks, discovering the power of visual communication',
      yearBCE: 40000,
      significance: 'Birth of symbolic thinking and visual pattern recognition',
      patternInnovation: 'Hand stencils and dot patterns',
      prerequisitePatterns: [],
      enabledPatterns: ['basic_counting', 'symbolic_representation'],
      timelinePosition: 1,
      color: '#8B4513'
    },
    {
      periodId: 'prehistory',
      title: 'Ishango Bone Counting',
      description: 'Mathematical thinking emerges with organized tally systems for tracking herds and seasons',
      yearBCE: 20000,
      significance: 'First evidence of mathematical organization and lunar calendar awareness',
      patternInnovation: 'Tally mark grouping and numerical patterns',
      prerequisitePatterns: ['basic_counting'],
      enabledPatterns: ['advanced_counting', 'calendar_systems'],
      timelinePosition: 2,
      color: '#8B4513'
    },
    {
      periodId: 'mesopotamia',
      title: 'Cuneiform Writing System',
      description: 'Complex wedge-shaped symbols create the first true writing system',
      yearBCE: 3200,
      significance: 'Information can be stored and transmitted across time and space',
      patternInnovation: 'Systematic symbol combinations and grid organization',
      prerequisitePatterns: ['symbolic_representation'],
      enabledPatterns: ['complex_systems', 'administrative_mathematics'],
      timelinePosition: 3,
      color: '#B8860B'
    },
    {
      periodId: 'mesopotamia',
      title: 'Ziggurat Construction',
      description: 'Massive stepped pyramids demonstrate advanced geometric planning',
      yearBCE: 2100,
      significance: 'Architecture becomes a mathematical art form',
      patternInnovation: 'Proportional stepped structures and astronomical alignment',
      prerequisitePatterns: ['complex_systems'],
      enabledPatterns: ['architectural_geometry', 'proportional_design'],
      timelinePosition: 4,
      color: '#B8860B'
    },
    {
      periodId: 'ancient_egypt',
      title: 'Great Pyramid Construction',
      description: 'Perfect mathematical precision in the world\'s most ambitious building project',
      yearBCE: 2580,
      significance: 'Demonstrates mastery of geometry, engineering, and divine proportion',
      patternInnovation: 'Golden ratio and precise right angle construction',
      prerequisitePatterns: ['architectural_geometry', 'proportional_design'],
      enabledPatterns: ['divine_geometry', 'precision_measurement'],
      timelinePosition: 5,
      color: '#FFD700'
    },
    {
      periodId: 'islamic_golden_age',
      title: 'Islamic Geometric Art Revolution',
      description: 'Mathematical patterns become spiritual expression in art and architecture',
      yearBCE: -800, // 800 CE
      significance: 'Infinite patterns express divine mathematical beauty',
      patternInnovation: 'Complex tessellations and infinite non-repeating patterns',
      prerequisitePatterns: ['divine_geometry', 'precision_measurement'],
      enabledPatterns: ['infinite_patterns', 'algorithmic_art'],
      timelinePosition: 6,
      color: '#006400'
    }
  ]);

  console.log('✅ RPG Quest System seeded!');
  console.log('🎯 Ready for Pattern Quest adventures!');
}

export async function createCharacterArchetypes() {
  console.log('👥 Creating Character Archetypes...');
  
  // These will be used to generate character-specific badges and quests
  const archetypes = [
    // K-1: Cave Artist Apprentices
    {
      grade: 'K-1',
      archetype: 'Cave Artist',
      description: 'Young pattern discoverer learning to see and create',
      power: 'Pattern Sight',
      powerDescription: 'Can see hidden patterns in nature',
      culturalPeriod: 'prehistory',
      badges: [
        { id: 'bone_counter', name: 'Bone Counter', icon: '🦴', description: 'Masters tally mark counting like ancient hunters' },
        { id: 'moon_tracker', name: 'Moon Tracker', icon: '🌙', description: 'Can track lunar patterns like prehistoric astronomers' },
        { id: 'hand_marker', name: 'Hand Marker', icon: '✋', description: 'Creates beautiful symmetrical hand art' },
        { id: 'pattern_spotter', name: 'Pattern Spotter', icon: '👁️', description: 'Finds patterns everywhere in nature' }
      ]
    },
    
    // 2-3: Ancient Pattern Keepers  
    {
      grade: '2-3',
      archetype: 'Egyptian Scribe',
      description: 'Keeper of sacred geometric knowledge and divine proportions',
      power: 'Grid Vision',
      powerDescription: 'Can see the hidden grid that underlies all Egyptian art',
      culturalPeriod: 'ancient_egypt',
      badges: [
        { id: 'pyramid_builder', name: 'Pyramid Builder', icon: '🔺', description: 'Masters the golden ratio secrets of pyramid construction' },
        { id: 'hieroglyph_artist', name: 'Hieroglyph Artist', icon: '𓂀', description: 'Creates beautiful symbol art with mathematical precision' },
        { id: 'nile_surveyor', name: 'Nile Surveyor', icon: '📐', description: 'Uses sacred geometry to measure and plan' },
        { id: 'pharaoh_architect', name: 'Pharaoh Architect', icon: '👑', description: 'Designs monuments that will last forever' }
      ]
    },
    
    {
      grade: '2-3',
      archetype: 'Mesopotamian Architect',
      description: 'Builder of the first cities using mathematical precision',
      power: 'Seal Stamping',
      powerDescription: 'Can create repeating patterns that tell eternal stories',
      culturalPeriod: 'mesopotamia',
      badges: [
        { id: 'ziggurat_master', name: 'Ziggurat Master', icon: '🏛️', description: 'Builds stepped pyramids reaching toward heaven' },
        { id: 'cuneiform_artist', name: 'Cuneiform Artist', icon: '𒀸', description: 'Creates wedge patterns that preserve knowledge' },
        { id: 'wheel_inventor', name: 'Wheel Inventor', icon: '⭕', description: 'Masters the circle that revolutionized transportation' },
        { id: 'star_calculator', name: 'Star Calculator', icon: '⭐', description: 'Uses base-60 math to track celestial patterns' }
      ]
    },

    // 4-5: Medieval Pattern Masters
    {
      grade: '4-5',
      archetype: 'Islamic Mathematician',
      description: 'Seeker of infinite patterns that reflect divine beauty',
      power: 'Star Weaving',
      powerDescription: 'Can create patterns so complex they seem alive',
      culturalPeriod: 'islamic_golden_age',
      badges: [
        { id: 'infinite_pattern_master', name: 'Infinite Pattern Master', icon: '∞', description: 'Creates patterns that never repeat yet never end' },
        { id: 'geometric_alchemist', name: 'Geometric Alchemist', icon: '🌟', description: 'Transforms simple shapes into complex beauty' },
        { id: 'tile_artist', name: 'Tile Artist', icon: '◊', description: 'Masters tessellations that cover infinite planes' },
        { id: 'music_mathematician', name: 'Music Mathematician', icon: '♪', description: 'Discovers the mathematical ratios in beautiful music' }
      ]
    }
  ];

  // Note: We're not inserting these directly as they're reference data for quest/badge generation
  console.log('✅ Character Archetypes defined!');
  console.log(`👥 Created ${archetypes.length} character archetypes across grade levels`);
  
  return archetypes;
}

// Run both functions if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedRPGQuestSystem()
    .then(() => createCharacterArchetypes())
    .catch(console.error);
}