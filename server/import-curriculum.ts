import { db } from './db';
import { 
  lessonComponents,
  myths,
  materialCulture,
  spatialComplexityAchievements,
  culturalPeriods
} from '../shared/schema';

// First add the prehistory period
export async function addPrehistoryPeriod() {
  await db.insert(culturalPeriods).values({
    id: 'prehistory',
    name: 'Prehistory & Stone Age',
    description: 'The dawn of human consciousness where pattern recognition and geometric thinking first emerged',
    timeRange: '300,000-3500 BCE',
    location: 'Global - wherever early humans lived',
    colorPalette: {
      primary: '#8B4513',    // saddle brown
      secondary: '#DEB887',  // burlywood
      accent: '#CD853F',     // peru
      background: '#F5DEB3'  // wheat
    },
    visualStyle: 'Cave art, hand stencils, natural patterns, stone tools',
    culturalAesthetic: 'Harmony with nature, pattern discovery, symbolic thinking emergence',
    spatialComplexityMin: 0,
    spatialComplexityMax: 1,
    backgroundMusic: '/audio/prehistoric-ambient.mp3',
    ambientSounds: ['/audio/cave-echoes.mp3', '/audio/crackling-fire.mp3'],
    primaryImages: [
      '/images/cave-paintings.jpg',
      '/images/stone-tools.jpg',
      '/images/prehistoric-landscape.jpg'
    ],
    sortOrder: 0,
    isActive: true
  });
}

// First, let's create comprehensive myths for all periods
export async function createComprehensiveMythCollection() {
  console.log('📚 Creating comprehensive myth collection...');

  // ===== PREHISTORY / STONE AGE MYTHS =====
  const prehistoryMyths = [
    {
      id: 'first_mark_cave',
      periodId: 'prehistory',
      title: 'The Cave of First Marks',
      fullStory: `Long ago, when the world was young and humans first learned to think, there lived a young person named Kira in a time before cities, before farms, before even the wheel. Kira's people lived in caves and followed the great herds across endless lands. One day, while sheltering from a storm, Kira noticed how raindrops made perfect circles in the mud. "Look!" she whispered, pressing her finger into the soft earth to make another circle. Her grandmother smiled and showed her how to make lines and dots with burnt sticks. That cave became the first art studio, where Kira learned that patterns could tell stories, count animals, and share wisdom. The marks on those cave walls weren't just pictures - they were the beginning of mathematics, art, and human learning itself.`,
      summary: 'A young cave dweller discovers pattern-making and creates the first artistic and mathematical expressions.',
      moralLesson: 'Every great discovery starts with noticing patterns in the world around us.',
      mathematicalTheme: 'Pattern recognition and symbolic representation',
      spatialComplexity: 0,
      geometricConcepts: ['dots', 'lines', 'circles', 'basic patterns'],
      archetype: 'invention',
      mainCharacters: ['Kira the Pattern Discoverer', 'Wise Grandmother', 'The Storm'],
      keyThemes: ['discovery', 'observation', 'creativity', 'learning'],
      gradeAppropriate: ['K-1', '2-3'],
      estimatedReadingTime: 3
    },
    {
      id: 'counting_mammoth_herds',
      periodId: 'prehistory', 
      title: 'The Great Mammoth Count',
      fullStory: `In the frozen lands where woolly mammoths roamed, a clever hunter named Tor faced an impossible task. The tribal chief asked, "How many mammoths cross our valley each season?" But the herds were so vast that counting seemed impossible. Tor watched and noticed something magical - the mammoths always traveled in groups. He began making marks on a bone: one mark for each group of five mammoths, with a special longer mark for every fifth group. Soon, Tor could track not just mammoths, but seasons, days, and even predict when the herds would return. His "counting bone" became the tribe's most treasured tool, helping them plan hunts, prepare food, and survive the harsh winters. The Ishango bone still exists today, showing us that mathematics began with the simple human need to understand and count our world.`,
      summary: 'A prehistoric hunter invents a counting system to track mammoth herds.',
      moralLesson: 'Mathematical thinking helps us solve practical problems and survive.',
      mathematicalTheme: 'Counting, tallying, and early number systems',
      spatialComplexity: 0,
      geometricConcepts: ['tally marks', 'grouping', 'linear sequences', 'counting'],
      archetype: 'invention',
      mainCharacters: ['Tor the Hunter', 'Tribal Chief', 'Mammoth Herds'],
      keyThemes: ['problem-solving', 'survival', 'innovation', 'planning'],
      gradeAppropriate: ['K-1', '2-3'],
      estimatedReadingTime: 4
    },
    {
      id: 'symmetry_of_hands',
      periodId: 'prehistory',
      title: 'The Mirror of Two Hands',
      fullStory: `Young Zara loved to place her hands against the cave wall and trace around them with colored clay. One day, she noticed something magical - her left hand looked exactly like her right hand, but backwards! She called to her friend Jai, "Look! My hands are like reflections in the river!" Together, they began exploring this mystery. They found that butterflies had matching wings, leaves had matching sides, and even their own faces were almost the same on both sides. Zara and Jai began creating "symmetry art" on their cave walls - paintings where the left side matched the right side perfectly. Their discovery of symmetry became the foundation for all the beautiful patterns their people would create, from pottery to clothing to the great monuments they would build in distant futures.`,
      summary: 'Two cave children discover bilateral symmetry through hand art.',
      moralLesson: 'Nature is full of mathematical patterns waiting to be discovered.',
      mathematicalTheme: 'Bilateral symmetry and reflection',
      spatialComplexity: 0,
      geometricConcepts: ['symmetry', 'reflection', 'matching halves', 'mirror patterns'],
      archetype: 'discovery',
      mainCharacters: ['Zara the Observer', 'Jai the Explorer', 'Nature'],
      keyThemes: ['exploration', 'friendship', 'nature observation', 'discovery'],
      gradeAppropriate: ['K-1', '2-3'],
      estimatedReadingTime: 3
    },
    {
      id: 'triangle_shelter_strength',
      periodId: 'prehistory',
      title: 'The Strongest Shape',
      fullStory: `When fierce winds threatened to destroy their shelters, the people of the great plains were desperate. Elder Wisdom-Keeper had seen many storms, but this one was different. Young architect Kael suggested, "What if we build like the mountains?" He pointed to the distant peaks - all triangular shapes that had stood firm for countless seasons. Against the elders' doubts, Kael built a triangular frame. When the storm came, while other shelters collapsed, Kael's triangle stood strong. The winds pushed against it, but the three sides supported each other perfectly. From that day forward, triangles became the sacred shape of strength. Every tent, every roof, every tool was designed with triangular support. The triangle taught the people that in unity and mutual support, even the weakest materials could become unbreakable.`,
      summary: 'A young builder discovers that triangular structures are the strongest.',
      moralLesson: 'Unity and mutual support create strength greater than individual parts.',
      mathematicalTheme: 'Geometric strength and structural stability',
      spatialComplexity: 1,
      geometricConcepts: ['triangles', 'structural stability', 'geometric strength', 'three-sided shapes'],
      archetype: 'invention',
      mainCharacters: ['Kael the Builder', 'Elder Wisdom-Keeper', 'The Storm'],
      keyThemes: ['innovation', 'strength', 'cooperation', 'wisdom'],
      gradeAppropriate: ['K-1', '2-3', '4-5'],
      estimatedReadingTime: 4
    },
    {
      id: 'circle_fire_magic',
      periodId: 'prehistory',
      title: 'The Sacred Circle of Fire',
      fullStory: `In the dark days when fire was rare and precious, the Fire-Keeper Ember faced a terrible problem. Fires kept spreading wildly or dying out completely. One night, watching sparks dance in the darkness, Ember noticed something important - the sparks flew out in all directions equally, like the spokes of a wheel. "Fire wants to be a circle!" she realized. Ember began building fire pits in perfect circles, with stones arranged like the face of the sun. The circular fire pits controlled the flames perfectly - fire could not escape the circle, but warmth flowed out equally in all directions. Soon, every fire pit was circular, and people gathered in circles around them. The circle became sacred, representing unity, equality, and the power of community. To this day, we still gather in circles to share stories, make decisions, and feel connected to one another.`,
      summary: 'A Fire-Keeper discovers that circular arrangements control fire and create community.',
      moralLesson: 'Good design serves both practical needs and brings people together.',
      mathematicalTheme: 'Circular geometry and radial symmetry',
      spatialComplexity: 1,
      geometricConcepts: ['circles', 'radial symmetry', 'equal distribution', 'circumference'],
      archetype: 'invention',
      mainCharacters: ['Ember the Fire-Keeper', 'The Community', 'Sacred Fire'],
      keyThemes: ['community', 'safety', 'sacred geometry', 'innovation'],
      gradeAppropriate: ['K-1', '2-3', '4-5'],
      estimatedReadingTime: 4
    }
  ];

  // ===== MESOPOTAMIAN MYTHS =====
  const mesopotamianMyths = [
    {
      id: 'gilgamesh_geometry_quest',
      periodId: 'mesopotamia',
      title: 'Gilgamesh and the Geometry of Immortality',
      fullStory: `Mighty King Gilgamesh of Uruk was the greatest builder in all of Mesopotamia, but he was not satisfied with earthly achievements. After losing his dear friend Enkidu, Gilgamesh sought the secret of immortality. The wise Utnapishtim told him: "True immortality lies not in living forever, but in creating patterns that endure." He challenged Gilgamesh to build something that would last for all time. Gilgamesh began with a single brick, then another, discovering that rectangles fit together perfectly with no gaps. He learned that squares could tile infinitely, that triangles provided unshakeable strength, and that circles distributed weight evenly. As he built his great ziggurat, each level smaller than the last in perfect mathematical proportion, Gilgamesh realized the truth - his geometric patterns would teach builders for thousands of years. Though his body would not last forever, his mathematical discoveries would make him truly immortal.`,
      summary: 'King Gilgamesh discovers that mathematical patterns provide a form of immortality.',
      moralLesson: 'Knowledge and wisdom can make our contributions immortal.',
      mathematicalTheme: 'Geometric construction and mathematical legacy',
      spatialComplexity: 2,
      geometricConcepts: ['rectangles', 'tiling patterns', 'proportional sequences', 'stepped structures'],
      archetype: 'heroic journey',
      mainCharacters: ['Gilgamesh', 'Enkidu', 'Utnapishtim the Wise'],
      keyThemes: ['immortality', 'friendship', 'legacy', 'wisdom'],
      gradeAppropriate: ['2-3', '4-5', '6-8'],
      estimatedReadingTime: 5
    },
    {
      id: 'inanna_descent_geometry',
      periodId: 'mesopotamia',
      title: 'Inanna\'s Mathematical Descent',
      fullStory: `Brave goddess Inanna decided to visit her sister Ereshkigal in the underworld, but the journey required passing through seven gates. At each gate, she had to remove one piece of her divine regalia - but the guardian of each gate posed a geometric riddle. "To pass through my triangular gate," said the first guardian, "tell me how many triangles hide within a six-pointed star." Inanna counted carefully and answered correctly. At the second gate, she had to arrange square tiles to fill a rectangular courtyard with no gaps. Each challenge grew more complex, requiring deeper understanding of shapes, angles, and spatial relationships. When Inanna finally reached the underworld, she realized the geometric riddles weren't obstacles - they were preparations. Each problem had strengthened her mind, teaching her to see patterns and solve complex puzzles. When she returned to the upper world, Inanna brought these mathematical gifts to humanity, establishing the first schools where children learned geometry through stories and games.`,
      summary: 'Goddess Inanna learns geometry by solving riddles during her underworld journey.',
      moralLesson: 'Challenges that seem like obstacles are often opportunities to learn.',
      mathematicalTheme: 'Progressive geometric problem-solving',
      spatialComplexity: 2,
      geometricConcepts: ['triangular decomposition', 'tiling', 'spatial problem-solving', 'progressive complexity'],
      archetype: 'heroic journey',
      mainCharacters: ['Inanna', 'Ereshkigal', 'Seven Gate Guardians'],
      keyThemes: ['courage', 'learning', 'transformation', 'wisdom'],
      gradeAppropriate: ['2-3', '4-5', '6-8'],
      estimatedReadingTime: 6
    },
    {
      id: 'marduk_order_chaos',
      periodId: 'mesopotamia',
      title: 'Marduk Brings Order to Chaos',
      fullStory: `In the beginning, the universe was Tiamat - a swirling chaos of water and darkness with no pattern or structure. Nothing could live or grow in such disorder. Young god Marduk volunteered to face Tiamat and bring order to creation, but he needed a plan. The wise god Ea taught him the secret: "Chaos fears geometry. Show Tiamat the power of mathematical order." Marduk crafted a net with perfect square openings, arrows that flew in straight lines, and winds that moved in precise circular patterns. In the great battle, every time Tiamat tried to create chaos, Marduk responded with geometric order. His square net captured her randomness, his straight arrows flew true, and his circular winds created organized storms. When Marduk won, he used Tiamat's body to create an ordered universe - circular orbits for planets, straight horizons for earth and sky, and geometric patterns in all living things. From that day forward, geometry became the language of creation itself.`,
      summary: 'God Marduk uses geometric order to defeat chaos and create an organized universe.',
      moralLesson: 'Order and structure help us overcome confusion and create something beautiful.',
      mathematicalTheme: 'Geometric order vs. chaos',
      spatialComplexity: 2,
      geometricConcepts: ['grids and nets', 'linear projectiles', 'circular motion', 'cosmic geometry'],
      archetype: 'creation myth',
      mainCharacters: ['Marduk', 'Tiamat', 'Ea the Wise'],
      keyThemes: ['order vs chaos', 'creation', 'wisdom', 'cosmic harmony'],
      gradeAppropriate: ['2-3', '4-5', '6-8'],
      estimatedReadingTime: 5
    },
    {
      id: 'enki_water_channels',
      periodId: 'mesopotamia',
      title: 'Enki\'s Gift of Sacred Geometry',
      fullStory: `When the first humans settled between the Tigris and Euphrates rivers, they faced a deadly problem - floods destroyed their crops, while droughts starved their families. The wise god Enki watched their suffering and decided to help, but his gift came with a challenge. "I will teach you to control water," he said, "but first you must learn the language of water itself." Enki showed them how water naturally flows in curved lines, always seeking the lowest path. He taught them to dig channels in gentle curves that followed water's preferences, not straight lines that fought against them. "Water is wise," Enki explained. "It knows that the shortest distance is not always straight - sometimes curves are more efficient." As humans learned to work with water's geometry rather than against it, they created the first irrigation systems. Their curved canals nourished the first farms, their circular reservoirs stored water for dry seasons, and their society flourished. Enki's gift of hydraulic geometry became the foundation of civilization itself.`,
      summary: 'God Enki teaches humans that working with natural geometric patterns is more effective than fighting them.',
      moralLesson: 'Understanding and respecting natural patterns leads to better solutions.',
      mathematicalTheme: 'Natural geometry and fluid dynamics',
      spatialComplexity: 2,
      geometricConcepts: ['curved paths', 'flow optimization', 'natural patterns', 'hydraulic geometry'],
      archetype: 'divine gift',
      mainCharacters: ['Enki', 'First Farmers', 'Rivers Tigris and Euphrates'],
      keyThemes: ['cooperation with nature', 'wisdom', 'civilization', 'sustainable design'],
      gradeAppropriate: ['2-3', '4-5', '6-8'],
      estimatedReadingTime: 5
    },
    {
      id: 'tower_babel_proportion',
      periodId: 'mesopotamia',
      title: 'The Tower of Babel and Perfect Proportions',
      fullStory: `The people of Babylon were master builders who dreamed of constructing a tower so tall it would reach the heavens. Their brilliant architect, Nimrod, began with confidence - after all, they had built the greatest ziggurats in the world. But as the tower grew taller, strange problems arose. The base began to crack, the structure swayed dangerously, and workers became exhausted climbing to higher levels. Nimrod realized they had forgotten the ancient wisdom of proportion. He studied the greatest ziggurats and discovered the secret: each level must be proportionally smaller than the one below, and the total height must relate mathematically to the base width. But in their pride, the builders had ignored these geometric rules. As the tower grew beyond safe proportions, it became impossible to coordinate work between levels - workers speaking the "language" of different heights could no longer understand each other. The tower fell not because the gods were angry, but because the builders had forgotten that even the grandest dreams must follow mathematical laws. This taught all future architects that ambition must be balanced with geometric wisdom.`,
      summary: 'The Tower of Babel fails because builders ignore mathematical laws of proportion.',
      moralLesson: 'Even the grandest dreams must respect natural laws and proportional relationships.',
      mathematicalTheme: 'Proportional relationships and structural mathematics',
      spatialComplexity: 3,
      geometricConcepts: ['proportional sequences', 'base-to-height ratios', 'structural stability', 'scaling limits'],
      archetype: 'cautionary tale',
      mainCharacters: ['Nimrod the Architect', 'Builders of Babylon', 'Tower of Babel'],
      keyThemes: ['hubris', 'proportion', 'cooperation', 'wisdom'],
      gradeAppropriate: ['4-5', '6-8'],
      estimatedReadingTime: 6
    }
  ];

  // ===== EGYPTIAN MYTHS =====
  const egyptianMyths = [
    {
      id: 'pyramid_golden_ratio',
      periodId: 'ancient_egypt',
      title: 'The Secret of the Great Pyramid',
      fullStory: `Master architect Hemiunu stood before Pharaoh Khufu with an impossible challenge - build a tomb so perfect it would last forever. But how do you create perfection? Hemiunu consulted the sacred texts and discovered the secret of the gods: the golden ratio. "Look at your body," the priest of Thoth told him. "From your navel to your feet, compared to your full height - this is the divine proportion." Hemiunu measured carefully and found the ratio was always the same: about 1 to 1.618. He found this same proportion in flower petals, nautilus shells, and even in the spiral of falcons diving from the sky. Using this divine ratio, Hemiunu designed the Great Pyramid. Each face, each angle, each internal chamber followed the golden proportion. When completed, the pyramid seemed to glow with perfect harmony. Pharaoh Khufu smiled - they had built not just a tomb, but a mathematical poem that would inspire wonder for thousands of years.`,
      summary: 'Architect Hemiunu discovers the golden ratio while designing the Great Pyramid.',
      moralLesson: 'Perfect harmony comes from understanding divine mathematical proportions.',
      mathematicalTheme: 'Golden ratio and divine proportion',
      spatialComplexity: 3,
      geometricConcepts: ['golden ratio', 'proportional design', 'harmonic relationships', 'divine geometry'],
      archetype: 'divine inspiration',
      mainCharacters: ['Hemiunu the Architect', 'Pharaoh Khufu', 'Priest of Thoth'],
      keyThemes: ['perfection', 'divine proportion', 'eternal beauty', 'mathematical harmony'],
      gradeAppropriate: ['4-5', '6-8'],
      estimatedReadingTime: 5
    },
    {
      id: 'thoth_geometry_wisdom',
      periodId: 'ancient_egypt',
      title: 'Thoth and the 47th Problem',
      fullStory: `Wise god Thoth, keeper of all knowledge, noticed that Egyptian surveyors struggled after the annual Nile floods. How could they rebuild their rectangular fields when all the boundary markers were washed away? Thoth decided to give humanity a perfect tool. He drew a triangle with sides of 3, 4, and 5 units, and showed that it always created a perfect right angle. "This is the sacred triangle," Thoth proclaimed. "When the floods erase your boundaries, use ropes knotted at these lengths. The triangle will always give you perfect corners for your fields, your temples, and your homes." The Egyptian rope-stretchers became masters of this 3-4-5 triangle, using it to create the precise right angles needed for pyramids, temples, and monuments. They called it "the Problem of Thoth" - though today we know it as the Pythagorean theorem. Thoth's gift showed that some mathematical truths are so fundamental they connect earth to heaven, practical work to divine knowledge.`,
      summary: 'God Thoth gives Egyptians the 3-4-5 triangle to create perfect right angles.',
      moralLesson: 'Mathematical truths connect practical needs with divine wisdom.',
      mathematicalTheme: 'Right triangles and the Pythagorean relationship',
      spatialComplexity: 2,
      geometricConcepts: ['right triangles', '3-4-5 triangle', 'practical geometry', 'surveying'],
      archetype: 'divine gift',
      mainCharacters: ['Thoth', 'Egyptian Surveyors', 'Nile River'],
      keyThemes: ['practical wisdom', 'divine knowledge', 'problem-solving', 'rebuilding'],
      gradeAppropriate: ['2-3', '4-5', '6-8'],
      estimatedReadingTime: 4
    }
  ];

  // ===== ISLAMIC GOLDEN AGE MYTHS =====
  const islamicMyths = [
    {
      id: 'ibn_sina_infinite_patterns',
      periodId: 'islamic_golden_age',
      title: 'Ibn Sina and the Pattern that Never Ends',
      fullStory: `In the House of Wisdom in Baghdad, the brilliant scholar Ibn Sina faced a fascinating challenge posed by the Caliph: "Create a pattern so beautiful it could decorate paradise itself, yet so complex that no human could ever complete it." Ibn Sina spent days studying the geometric patterns of flowers, crystals, and stars. He discovered that certain shapes could fit together perfectly, creating patterns that could extend infinitely without ever repeating exactly. Using pentagons, octagons, and stars, he created what would become known as quasi-crystalline patterns - designs so complex that they seemed to have a life of their own. "This pattern teaches us about infinity," Ibn Sina explained to his students. "Like divine knowledge, it has no end, no center, and no boundary. Every part contains the whole, and the whole extends beyond imagination." His infinite patterns became the foundation for Islamic geometric art, decorating mosques and palaces with mathematical beauty that pointed toward the infinite nature of divine creation.`,
      summary: 'Scholar Ibn Sina discovers infinite geometric patterns inspired by nature and divine mathematics.',
      moralLesson: 'True beauty comes from patterns that reflect the infinite nature of knowledge.',
      mathematicalTheme: 'Infinite patterns and quasi-crystalline geometry',
      spatialComplexity: 4,
      geometricConcepts: ['infinite tessellations', 'quasi-crystalline patterns', 'complex polygons', 'non-repeating designs'],
      archetype: 'scholarly discovery',
      mainCharacters: ['Ibn Sina', 'The Caliph', 'Students of the House of Wisdom'],
      keyThemes: ['infinite beauty', 'scholarly pursuit', 'divine inspiration', 'mathematical transcendence'],
      gradeAppropriate: ['4-5', '6-8'],
      estimatedReadingTime: 5
    },
    {
      id: 'al_kindi_music_mathematics',
      periodId: 'islamic_golden_age',
      title: 'Al-Kindi and the Geometry of Music',
      fullStory: `In 9th-century Baghdad, the polymath Al-Kindi was troubled by a question: "Why do some combinations of musical notes sound beautiful while others sound harsh?" Musicians knew which combinations worked, but no one understood why. Al-Kindi decided to investigate using mathematics. He discovered that beautiful musical intervals were based on simple mathematical ratios - 2:1 created an octave, 3:2 created a perfect fifth, 4:3 created a fourth. The more complex the ratio, the more dissonant the sound. But Al-Kindi's greatest insight came when he realized that these same ratios appeared in geometry and architecture. The proportions that made music beautiful were the same ones that made buildings harmonious and art pleasing to the eye. "Mathematics is the universal language of beauty," Al-Kindi proclaimed. "Whether in sound, sight, or space, harmony follows the same divine patterns." His discovery showed that music, mathematics, and visual art were all expressions of the same underlying geometric principles, uniting the senses through mathematical truth.`,
      summary: 'Al-Kindi discovers that musical harmony and geometric beauty follow the same mathematical principles.',
      moralLesson: 'Mathematical principles unite all forms of beauty across different senses.',
      mathematicalTheme: 'Mathematical ratios in music and visual harmony',
      spatialComplexity: 3,
      geometricConcepts: ['mathematical ratios', 'harmonic proportions', 'cross-sensory patterns', 'universal principles'],
      archetype: 'scholarly discovery',
      mainCharacters: ['Al-Kindi', 'Musicians of Baghdad', 'Students'],
      keyThemes: ['universal harmony', 'cross-disciplinary thinking', 'mathematical beauty', 'sensory unity'],
      gradeAppropriate: ['4-5', '6-8'],
      estimatedReadingTime: 5
    }
  ];

  // Add all myths to database
  await db.insert(myths).values([...prehistoryMyths, ...mesopotamianMyths, ...egyptianMyths, ...islamicMyths]);
  
  console.log('✅ Comprehensive myth collection created!');
  console.log(`📖 Created ${prehistoryMyths.length + mesopotamianMyths.length + egyptianMyths.length + islamicMyths.length} myths across all periods`);
}

// Import Kindergarten curriculum as draft lessons
export async function importKindergartenCurriculum() {
  console.log('🎨 Importing Kindergarten Cave Artist curriculum...');

  const kindergartenLessons = [
    // Unit 1: First Marks (Weeks 1-9)
    {
      periodId: 'prehistory',
      title: 'Finding Patterns in Nature',
      spatialComplexity: 0,
      mathematicalObjective: 'Recognize and identify visual patterns in natural objects (dots, spots, stripes)',
      artisticObjective: 'Observe and describe pattern elements in animal markings and natural formations',
      unifiedLearningGoal: 'Students discover that patterns are everywhere in nature and can be the foundation for both counting (math) and artistic expression (art)',
      estimatedDuration: 45,
      primaryMythId: 'first_mark_cave',
      spatialThinkingChallenges: ['Pattern scavenger hunt in nature images', 'Matching animal patterns to their geometric descriptions'],
      artisticCreationTasks: ['Draw dots like ladybug spots', 'Create stripe patterns like zebras', 'Paint spots like leopards'],
      mathematicalAnalysisTasks: ['Count dots in each animal pattern', 'Identify which animals have stripes vs spots vs other patterns'],
      spatialComplexityDemonstration: 'Student can identify, describe, and recreate basic patterns found in nature',
      crossDisciplinaryConnections: ['Science: animal adaptations', 'Art: observational drawing', 'Math: pattern recognition'],
      openingHook: 'Long ago, in the time of the first artists, a young cave dweller named Kira discovered something magical about the world around her...',
      culturalImmersion: {
        setting: 'Prehistoric cave with natural light filtering in',
        soundscape: 'Gentle cave echoes, distant animal sounds',
        visualElements: 'Cave paintings, animal figures, natural materials'
      },
      problemScenario: 'Kira needs to remember which animals are dangerous and which are safe, but there are so many! How can patterns help her?',
      reflectionPrompts: ['What patterns did you notice today?', 'Where else might you see these patterns?', 'How do patterns help animals?'],
      gradeLevel: 'K-1'
    },
    {
      periodId: 'prehistory',
      title: 'Making Our First Marks',
      spatialComplexity: 0,
      mathematicalObjective: 'Create simple geometric marks (dots, lines) and understand them as basic mathematical elements',
      artisticObjective: 'Use finger painting and mark-making to create artistic expressions inspired by cave art',
      unifiedLearningGoal: 'Students understand that basic marks (dots and lines) are the building blocks for both mathematical concepts and artistic creation',
      estimatedDuration: 45,
      primaryMythId: 'first_mark_cave',
      spatialThinkingChallenges: ['Combine dots and lines to make simple pictures', 'Create patterns using only dots and lines'],
      artisticCreationTasks: ['Finger paint cave art using earth colors', 'Make hand stencils like ancient artists', 'Create dot and line compositions'],
      mathematicalAnalysisTasks: ['Count the dots in their artwork', 'Measure the length of lines they drew', 'Sort marks by type (dots vs lines)'],
      spatialComplexityDemonstration: 'Student can intentionally create dots and lines and explain their artistic and mathematical properties',
      crossDisciplinaryConnections: ['History: prehistoric art', 'Science: natural pigments', 'Math: basic geometry'],
      openingHook: 'Kira pressed her finger into the soft clay and gasped - she had made the very first mark! But what could she do with this magical discovery?',
      culturalImmersion: {
        setting: 'Cave art studio with natural materials',
        soundscape: 'Dripping water, crackling fire',
        visualElements: 'Earth pigments, cave walls, handprint stencils'
      },
      problemScenario: 'Kira wants to tell a story about her day, but she hasn\'t invented words yet. How can dots and lines help her communicate?',
      reflectionPrompts: ['What story does your cave art tell?', 'How are dots different from lines?', 'What could you make with just dots and lines?'],
      gradeLevel: 'K-1'
    },
    {
      periodId: 'prehistory',
      title: 'The Magic of Tally Marks',
      spatialComplexity: 0,
      mathematicalObjective: 'Understand tally marks as a counting system and practice one-to-one correspondence',
      artisticObjective: 'Create artistic arrangements of tally marks inspired by the Ishango bone',
      unifiedLearningGoal: 'Students discover that organized mark-making serves both practical counting needs and creates visually pleasing patterns',
      estimatedDuration: 45,
      primaryMythId: 'counting_mammoth_herds',
      spatialThinkingChallenges: ['Create tally mark patterns that are both accurate for counting and beautiful to look at'],
      artisticCreationTasks: ['Design decorated counting bones', 'Create tally mark art patterns', 'Make bundled tally groups that look artistic'],
      mathematicalAnalysisTasks: ['Count objects using tally marks', 'Group tallies by fives', 'Compare different counting methods'],
      spatialComplexityDemonstration: 'Student can use tally marks for accurate counting while creating aesthetically pleasing arrangements',
      crossDisciplinaryConnections: ['History: prehistoric tools', 'Science: animal behavior', 'Math: counting systems'],
      openingHook: 'Hunter Tor faced an impossible task - counting a herd of mammoths so huge it stretched beyond the horizon...',
      culturalImmersion: {
        setting: 'Prehistoric hunting grounds with vast animal herds',
        soundscape: 'Mammoth calls, wind across plains',
        visualElements: 'Carved bones, tally marks, migrating herds'
      },
      problemScenario: 'The tribe needs to know how many mammoths passed through yesterday to plan tomorrow\'s hunt. Can you help Tor create a counting system?',
      reflectionPrompts: ['How do tally marks help us remember numbers?', 'What other things could we count with tallies?', 'Why are groups of five helpful?'],
      gradeLevel: 'K-1'
    },
    {
      periodId: 'prehistory',
      title: 'Hand Stencil Art - Bilateral Symmetry Discovery',
      spatialComplexity: 0,
      mathematicalObjective: 'Discover bilateral symmetry through hands and understand matching/mirroring concepts',
      artisticObjective: 'Create hand stencil art exploring symmetry and reflection in artistic composition',
      unifiedLearningGoal: 'Students understand that symmetry is both a mathematical concept (matching halves) and an artistic principle (balanced composition)',
      estimatedDuration: 45,
      primaryMythId: 'symmetry_of_hands',
      spatialThinkingChallenges: ['Predict what a hand stencil will look like before making it', 'Create symmetric compositions using hand prints'],
      artisticCreationTasks: ['Make hand stencil cave art', 'Create symmetric butterfly prints using handprints', 'Design balanced compositions'],
      mathematicalAnalysisTasks: ['Compare left and right hands for similarities', 'Find symmetric objects in nature', 'Identify lines of symmetry'],
      spatialComplexityDemonstration: 'Student can identify symmetry, create symmetric art, and explain why things match',
      crossDisciplinaryConnections: ['Science: bilateral symmetry in nature', 'Art: balanced composition', 'Math: geometric reflection'],
      openingHook: 'Young Zara pressed her hand against the cave wall and noticed something magical - it looked exactly like her other hand, but backwards!',
      culturalImmersion: {
        setting: 'Cave art workshop with hand stencils covering the walls',
        soundscape: 'Echoing cave sounds, gentle breathing',
        visualElements: 'Handprint galleries, natural pigments, mirror pools'
      },
      problemScenario: 'Zara and Jai want to decorate their cave with the most beautiful hand art ever, but something looks \"off\" about their arrangement. What makes art look balanced?',
      reflectionPrompts: ['What makes your hands special?', 'Where else do you see matching halves?', 'How does symmetry make art more beautiful?'],
      gradeLevel: 'K-1'
    }
  ];

  // Insert lessons
  await db.insert(lessonComponents).values(kindergartenLessons);
  
  console.log('✅ Kindergarten curriculum imported!');
  console.log(`📚 Created ${kindergartenLessons.length} draft lesson components`);
}

// Run the complete import
export async function runCompleteImport() {
  console.log('🚀 Starting complete curriculum import...');
  
  await addPrehistoryPeriod();
  await createComprehensiveMythCollection();
  await importKindergartenCurriculum();
  
  console.log('🎉 Complete import finished!');
  console.log('🎯 Spatial complexity framework is now populated with real curriculum content!');
}

// Run this if file is executed directly
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (import.meta.url === `file://${process.argv[1]}`) {
  runCompleteImport().catch(console.error);
}