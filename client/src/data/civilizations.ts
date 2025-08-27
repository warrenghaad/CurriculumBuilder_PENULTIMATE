export interface MythologicalShape {
  name: string;
  meaning: string;
  shapes: string[];
  deity?: string;
}

export interface Pattern {
  name: string;
  description: string;
  type: string;
  color?: string;
}

export interface Civilization {
  id: string;
  name: string;
  period: string;
  location: string;
  description: string;
  color: string;
  geometricContributions: string[];
  mythologicalShapes?: MythologicalShape[];
  patterns?: Pattern[];
  architecture?: string[];
  examples?: string[];
}

export const civilizations: Civilization[] = [
  {
    id: "prehistoric",
    name: "Prehistoric Cultures",
    period: "40,000 - 10,000 BCE",
    location: "Global",
    description: "The earliest human geometric expressions appeared in cave art and pottery, featuring simple repeated patterns and basic shapes that would become the foundation for all geometric art.",
    color: "bg-stone-600",
    geometricContributions: [
      "Simple repeated dots and lines in cave art",
      "Basic circular and triangular forms",
      "Rhythmic pattern creation",
      "Foundation of symbolic geometric representation"
    ],
    mythologicalShapes: [
      {
        name: "Cave Spirals",
        meaning: "Journey and cycles of life",
        shapes: ["spiral", "circle"],
      },
      {
        name: "Hand Stencils",
        meaning: "Human presence and identity",
        shapes: ["irregular polygon", "circle"],
      }
    ],
    patterns: [
      {
        name: "Dot Patterns",
        description: "Repeated dots creating rhythm",
        type: "Repetitive",
        color: "#8B5A2B"
      },
      {
        name: "Zigzag Lines",
        description: "Angular patterns suggesting movement",
        type: "Linear",
        color: "#654321"
      }
    ],
    examples: ["Lascaux Cave Art", "Blombos Cave Engravings"]
  },

  {
    id: "ancient_egypt",
    name: "Ancient Egypt",
    period: "3100 - 30 BCE",
    location: "Egypt",
    description: "Ancient Egyptian civilization created some of the most mathematically precise geometric forms in history, combining practical engineering with deep spiritual symbolism.",
    color: "bg-yellow-600",
    geometricContributions: [
      "Pyramid construction with precise triangular forms",
      "Lotus flower motifs and triangular tessellation",
      "Sacred geometry in temple design",
      "Mathematical precision in monumental architecture"
    ],
    mythologicalShapes: [
      {
        name: "Ankh",
        meaning: "Symbol of life and eternity",
        shapes: ["circle", "cross", "line"],
        deity: "Isis"
      },
      {
        name: "Eye of Horus",
        meaning: "Protection and royal power",
        shapes: ["triangle", "circle", "curved lines"],
        deity: "Horus"
      },
      {
        name: "Djed Pillar",
        meaning: "Stability and endurance",
        shapes: ["rectangle", "horizontal lines"],
        deity: "Osiris"
      }
    ],
    patterns: [
      {
        name: "Lotus Tessellation",
        description: "Interlocking lotus flower patterns",
        type: "Organic Geometric",
        color: "#FFD700"
      },
      {
        name: "Hieroglyphic Borders",
        description: "Rectangular frames with repeated symbols",
        type: "Symbolic",
        color: "#B8860B"
      }
    ],
    architecture: ["Pyramids of Giza", "Temple of Karnak"],
    examples: ["Great Pyramid", "Sphinx", "Temple of Luxor"]
  },

  {
    id: "mesopotamia",
    name: "Mesopotamia",
    period: "3500 - 539 BCE",
    location: "Iraq, Syria, Turkey",
    description: "The cradle of civilization developed complex geometric patterns in architecture and seals, creating intricate star and rosette motifs that influenced later cultures.",
    color: "bg-blue-800",
    geometricContributions: [
      "Star and rosette motifs in seals and architecture",
      "Ziggurat stepped pyramid design",
      "Complex repeating patterns on metalwork",
      "Early mathematical concepts in geometry"
    ],
    mythologicalShapes: [
      {
        name: "Eight-pointed Star",
        meaning: "Divine guidance and cosmic order",
        shapes: ["star", "octagon"],
        deity: "Ishtar"
      },
      {
        name: "Mesopotamian Rosette",
        meaning: "Fertility and abundance",
        shapes: ["circle", "petal shapes"],
      }
    ],
    patterns: [
      {
        name: "Cylinder Seal Patterns",
        description: "Repeated narrative scenes in geometric frames",
        type: "Narrative Geometric",
        color: "#4682B4"
      }
    ],
    architecture: ["Ziggurats", "Palace reliefs"],
    examples: ["Ishtar Gate", "Ziggurat of Ur"]
  },

  {
    id: "ancient_greece",
    name: "Ancient Greece",
    period: "800 - 146 BCE",
    location: "Greece, Mediterranean",
    description: "Greek civilization established mathematical principles of geometry and proportion, creating harmonious designs based on the Golden Ratio and perfect mathematical relationships.",
    color: "bg-blue-600",
    geometricContributions: [
      "Golden Ratio in temple design",
      "Meander (Greek key) patterns",
      "Mathematical approach to proportion",
      "Geometric harmony in architecture"
    ],
    mythologicalShapes: [
      {
        name: "Thunderbolt of Zeus",
        meaning: "Divine power and authority",
        shapes: ["zigzag", "triangular points"],
        deity: "Zeus"
      },
      {
        name: "Trident of Poseidon",
        meaning: "Control over seas and earthquakes",
        shapes: ["three triangular points", "vertical line"],
        deity: "Poseidon"
      },
      {
        name: "Owl of Athena",
        meaning: "Wisdom and knowledge",
        shapes: ["circle", "triangle", "curved lines"],
        deity: "Athena"
      }
    ],
    patterns: [
      {
        name: "Greek Meander",
        description: "Continuous rectangular spiral pattern",
        type: "Geometric",
        color: "#4169E1"
      },
      {
        name: "Acanthus Scroll",
        description: "Stylized leaf patterns in geometric forms",
        type: "Organic Geometric",
        color: "#6495ED"
      }
    ],
    architecture: ["Parthenon columns", "Temple pediments"],
    examples: ["Parthenon", "Temple of Hephaestus", "Delphi"]
  },

  {
    id: "ancient_rome",
    name: "Ancient Rome",
    period: "753 BCE - 476 CE",
    location: "Italy, Mediterranean, Europe",
    description: "Roman engineering applied geometric principles to create massive architectural achievements, perfecting the arch and dome while creating intricate mosaic patterns.",
    color: "bg-red-600",
    geometricContributions: [
      "Arch and dome engineering using circular geometry",
      "Complex mosaic tessellation patterns",
      "Perspective in wall paintings",
      "Large-scale geometric urban planning"
    ],
    mythologicalShapes: [
      {
        name: "Eagle of Jupiter",
        meaning: "Imperial power and divine authority",
        shapes: ["triangle", "curved wings", "circle"],
        deity: "Jupiter"
      },
      {
        name: "Caduceus of Mercury",
        meaning: "Commerce and communication",
        shapes: ["spiral", "wings", "vertical line"],
        deity: "Mercury"
      }
    ],
    patterns: [
      {
        name: "Roman Mosaic",
        description: "Complex tessellated patterns with geometric precision",
        type: "Tessellation",
        color: "#DC143C"
      }
    ],
    architecture: ["Pantheon dome", "Aqueduct arches"],
    examples: ["Pantheon", "Colosseum", "Roman Baths"]
  },

  {
    id: "islamic",
    name: "Islamic Golden Age",
    period: "8th - 14th Century CE",
    location: "Middle East, North Africa, Spain",
    description: "Islamic civilization perfected geometric art, creating incredibly complex tessellation patterns and architectural designs that avoided figurative representation while achieving mathematical perfection.",
    color: "bg-green-600",
    geometricContributions: [
      "Advanced tessellation in mosque design",
      "Complex star and polygon patterns",
      "Mathematical precision in decorative arts",
      "Arabesque interlaced geometric forms"
    ],
    mythologicalShapes: [
      {
        name: "Eight-fold Star",
        meaning: "Breath of Allah and regeneration",
        shapes: ["eight-pointed star", "octagon"]
      },
      {
        name: "Geometric Calligraphy",
        meaning: "Divine word made visible",
        shapes: ["angular letters", "geometric frames"]
      }
    ],
    patterns: [
      {
        name: "Girih Patterns",
        description: "Complex interlocking star and polygon patterns",
        type: "Mathematical Tessellation",
        color: "#228B22"
      },
      {
        name: "Arabesque",
        description: "Flowing geometric and vegetal patterns",
        type: "Interlaced Geometric",
        color: "#32CD32"
      }
    ],
    architecture: ["Mosque domes", "Muqarnas vaulting"],
    examples: ["Alhambra", "Dome of the Rock", "Isfahan Mosques"]
  },

  {
    id: "ancient_china",
    name: "Ancient China",
    period: "2000 BCE - 220 CE",
    location: "China",
    description: "Chinese civilization developed unique geometric symbolism based on cosmic principles, creating circular jade discs and angular bronze vessels that represented heaven and earth.",
    color: "bg-red-500",
    geometricContributions: [
      "Circular jade bi discs symbolizing heaven",
      "Angular bronze vessel designs",
      "Feng shui geometric principles",
      "Symmetrical garden and architectural design"
    ],
    mythologicalShapes: [
      {
        name: "Dragon",
        meaning: "Imperial power and cosmic energy",
        shapes: ["spiral", "curved lines", "segments"]
      },
      {
        name: "Yin-Yang",
        meaning: "Balance of opposing forces",
        shapes: ["circle", "curved division", "dots"]
      }
    ],
    patterns: [
      {
        name: "Cloud Scrolls",
        description: "Spiral patterns representing clouds and eternity",
        type: "Cosmic Geometric",
        color: "#FF6347"
      }
    ],
    examples: ["Forbidden City", "Temple of Heaven", "Ancient jade artifacts"]
  },

  {
    id: "mesoamerica",
    name: "Mesoamerican Cultures",
    period: "1500 BCE - 1500 CE",
    location: "Mexico, Central America",
    description: "Mesoamerican civilizations created stepped pyramids and intricate calendar systems based on geometric and astronomical principles, reflecting their understanding of cosmic order.",
    color: "bg-orange-600",
    geometricContributions: [
      "Stepped pyramid construction",
      "Complex calendar geometric designs",
      "Astronomical alignment in architecture",
      "Feathered serpent spiral motifs"
    ],
    mythologicalShapes: [
      {
        name: "Feathered Serpent",
        meaning: "Renewal and cosmic cycles",
        shapes: ["spiral", "diamond patterns", "curved lines"],
        deity: "Quetzalcoatl"
      },
      {
        name: "Step Fret",
        meaning: "Lightning and divine power",
        shapes: ["stepped rectangles", "angular spirals"]
      }
    ],
    patterns: [
      {
        name: "Aztec Calendar Patterns",
        description: "Concentric circular patterns with geometric divisions",
        type: "Astronomical Geometric",
        color: "#FF8C00"
      }
    ],
    architecture: ["Pyramid temples", "Ball courts"],
    examples: ["Teotihuacan", "Chichen Itza", "Aztec Calendar Stone"]
  },

  {
    id: "indian",
    name: "Ancient India",
    period: "2600 BCE - 550 CE",
    location: "Indian Subcontinent",
    description: "Indian civilization developed sophisticated geometric concepts in temple architecture and spiritual practices, creating mandalas and complex radial symmetry designs for meditation and cosmic representation.",
    color: "bg-purple-600",
    geometricContributions: [
      "Mandala radial symmetry in temple design",
      "Complex geometric patterns in textiles",
      "Yantra geometric meditation diagrams",
      "Mathematical principles in sacred architecture"
    ],
    mythologicalShapes: [
      {
        name: "Trishula of Shiva",
        meaning: "Destruction and creation cycles",
        shapes: ["three triangular points", "vertical line"],
        deity: "Shiva"
      },
      {
        name: "Lotus of Lakshmi",
        meaning: "Purity and spiritual awakening",
        shapes: ["circle", "radial petals", "geometric center"],
        deity: "Lakshmi"
      },
      {
        name: "Chakra Wheel",
        meaning: "Cosmic order and dharma",
        shapes: ["circle", "spokes", "geometric divisions"],
        deity: "Vishnu"
      }
    ],
    patterns: [
      {
        name: "Mandala Patterns",
        description: "Radial geometric patterns for meditation",
        type: "Spiritual Geometric",
        color: "#8A2BE2"
      },
      {
        name: "Rangoli Designs",
        description: "Geometric floor patterns for festivals",
        type: "Decorative Geometric",
        color: "#9370DB"
      }
    ],
    architecture: ["Temple mandala layouts", "Stupas"],
    examples: ["Khajuraho Temples", "Ajanta Caves", "Sanchi Stupa"]
  }
];
