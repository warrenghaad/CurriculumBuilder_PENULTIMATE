// Curriculum data based on the comprehensive educational resource provided

export interface Activity {
  id: string;
  title: string;
  relatedObjects?: string[]; // IDs of related material objects
  learningObjectives: string[];
  teacherInstructions: string[];
  studentInstructions: string[];
  resources: string[];
  duration: number; // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface GradeData {
  focus: string;
  activities: Activity[];
  commonResources: string[];
  safetyNotes: string[];
}

export const curriculumData: Record<string, GradeData> = {
  "K-1": {
    focus: "Decomposing and Composing Basic Shapes in Animals and Mythological Symbols",
    activities: [
      {
        id: "k1-basic-shapes-animals",
        title: "Finding Shapes in Animals",
        relatedObjects: ["mesopotamian-wheel"], // Connect to circular shapes
        learningObjectives: [
          "Identify basic shapes (circle, triangle, square) in animals",
          "Decompose complex animal figures into basic shapes",
          "Recompose shapes to recreate animal figures"
        ],
        teacherInstructions: [
          "Show images of animals (lion, fish) and discuss component shapes",
          "Provide printed templates with dotted lines showing shape breakdowns",
          "Help students trace and cut out shapes during guided practice",
          "Facilitate discussion about shape choices and their meanings"
        ],
        studentInstructions: [
          "Look at the picture of a lion or fish",
          "Find circles, triangles, and squares in the picture",
          "Cut out the shapes from the template",
          "Glue them together to make the picture again",
          "Tell your teacher why shapes look important"
        ],
        resources: [
          "Printable animal templates",
          "Safety scissors",
          "Glue sticks",
          "Crayons for coloring"
        ],
        duration: 40,
        difficulty: "beginner"
      },
      {
        id: "k1-mythological-symbols",
        title: "Power Shapes from Stories",
        relatedObjects: ["egyptian-pyramid-blocks"], // Connect to rectangular shapes and power symbols
        learningObjectives: [
          "Identify basic shapes in mythological symbols",
          "Understand that shapes can represent power or life",
          "Connect shapes to simple cultural meanings"
        ],
        teacherInstructions: [
          "Introduce simple mythological symbols (Ankh, simple trident)",
          "Use large, clear images with obvious shape components",
          "Guide students to identify circles as 'life' and triangles as 'power'",
          "Encourage storytelling about what the shapes might mean"
        ],
        studentInstructions: [
          "Look at the special symbol picture",
          "Find the circle and triangle shapes",
          "Cut out and glue the shapes together",
          "Tell a friend what power you think the shape has"
        ],
        resources: [
          "Large symbol templates",
          "Safety scissors",
          "Glue sticks",
          "Stickers for decoration"
        ],
        duration: 30,
        difficulty: "beginner"
      }
    ],
    commonResources: [
      "Safety scissors",
      "Glue sticks",
      "Colored paper",
      "Crayons",
      "Stickers",
      "Large printouts"
    ],
    safetyNotes: [
      "Always supervise scissor use",
      "Use only safety scissors with rounded tips",
      "Ensure glue sticks are washable and non-toxic"
    ]
  },

  "2-3": {
    focus: "Decomposing and Composing with Cultural Context",
    activities: [
      {
        id: "23-cultural-symbols",
        title: "Symbols from Ancient Times",
        relatedObjects: ["greek-compass", "mesopotamian-wheel"],
        learningObjectives: [
          "Decompose and compose complex mythological symbols",
          "Understand cultural significance of shapes in different civilizations",
          "Create stories about symbol powers"
        ],
        teacherInstructions: [
          "Present slideshow of mythological symbols with cultural context",
          "Explain simple cultural meanings (protection, strength)",
          "Provide worksheets with symbols and blank grids",
          "Guide drawing and labeling of component shapes",
          "Encourage creative storytelling about symbol powers"
        ],
        studentInstructions: [
          "Look at the Eye of Horus or Thor's hammer picture",
          "Break it into shapes (triangle for eyebrow, circle for eye)",
          "Draw the shapes on the grid to remake the symbol",
          "Write or tell a short story about the symbol's power"
        ],
        resources: [
          "Cultural symbol worksheets",
          "Grid paper",
          "Colored pencils",
          "Symbol slideshow materials"
        ],
        duration: 55,
        difficulty: "beginner"
      },
      {
        id: "23-pattern-recognition",
        title: "Repeating Patterns in Cultures",
        learningObjectives: [
          "Recognize repeating geometric patterns",
          "Understand how patterns were used in ancient cultures",
          "Create simple cultural patterns"
        ],
        teacherInstructions: [
          "Show examples of patterns from different cultures",
          "Demonstrate how basic shapes repeat to form patterns",
          "Provide pattern templates for students to continue",
          "Connect patterns to their cultural uses (decoration, protection)"
        ],
        studentInstructions: [
          "Look at the repeating pattern from ancient Egypt",
          "Find which shapes repeat over and over",
          "Continue the pattern on your paper",
          "Create your own pattern using triangles and circles"
        ],
        resources: [
          "Pattern templates",
          "Rulers",
          "Colored pencils",
          "Cultural pattern examples"
        ],
        duration: 45,
        difficulty: "intermediate"
      }
    ],
    commonResources: [
      "Grid paper",
      "Colored pencils",
      "Rulers",
      "Cultural image cards",
      "Story templates",
      "Glue sticks"
    ],
    safetyNotes: [
      "Supervise use of rulers and pencils",
      "Ensure age-appropriate cultural content",
      "Provide support for fine motor skill development"
    ]
  },

  "4-5": {
    focus: "Creating 2D and 3D Geometric Figures, Introduction to Mandalas and Sacred Geometry",
    activities: [
      {
        id: "45-3d-construction",
        title: "Building Sacred Symbols in 3D",
        relatedObjects: ["greek-compass", "egyptian-pyramid-blocks"],
        learningObjectives: [
          "Create mythological symbols in 2D and 3D using basic shapes",
          "Understand proportional relationships in sacred geometry",
          "Apply Golden Ratio concepts in construction"
        ],
        teacherInstructions: [
          "Explain sacred geometry and Golden Ratio using natural examples",
          "Demonstrate 2D construction with rulers and compasses",
          "Guide 3D construction using clay or cardboard",
          "Discuss how geometry creates beauty and power in symbols"
        ],
        studentInstructions: [
          "Draw a trident in small and large sizes using ruler and compass",
          "Build a 3D version using clay or cardboard shapes",
          "Make sure your proportions look balanced",
          "Explain why symmetry makes things look powerful"
        ],
        resources: [
          "Rulers and compasses",
          "Clay or cardboard",
          "Craft knives (teacher use only)",
          "Sacred geometry examples"
        ],
        duration: 75,
        difficulty: "intermediate"
      },
      {
        id: "45-mandala-intro",
        title: "Creating Simple Mandalas",
        relatedObjects: ["indian-mandala-compass", "islamic-geometric-tile"],
        learningObjectives: [
          "Understand mandala structure and radial symmetry",
          "Create mandalas using compass and ruler",
          "Connect mandala creation to meditation and focus"
        ],
        teacherInstructions: [
          "Explain mandala history and cultural significance",
          "Demonstrate compass use for concentric circles",
          "Guide creation of radial symmetry patterns",
          "Discuss the meditative aspects of geometric construction"
        ],
        studentInstructions: [
          "Use a compass to draw circles inside circles",
          "Add lines that go from center to edge",
          "Make patterns that repeat around the center",
          "Focus quietly while you draw to feel calm"
        ],
        resources: [
          "Compasses",
          "Rulers",
          "Large paper",
          "Colored pencils",
          "Mandala examples"
        ],
        duration: 60,
        difficulty: "intermediate"
      }
    ],
    commonResources: [
      "Compasses",
      "Rulers",
      "Clay",
      "Cardboard",
      "Craft materials",
      "Sacred geometry diagrams"
    ],
    safetyNotes: [
      "Supervise compass use carefully",
      "Teacher handles all cutting tools",
      "Provide guidance for precise measurements"
    ]
  },

  "6-8": {
    focus: "Advanced Construction of Mandalas, Radial Symmetry, and Complex Sacred Geometry",
    activities: [
      {
        id: "68-advanced-mandala",
        title: "Complex Mandala Construction",
        relatedObjects: ["indian-mandala-compass", "islamic-geometric-tile"],
        learningObjectives: [
          "Construct detailed mandalas with multiple layers",
          "Apply mathematical concepts of radial symmetry",
          "Understand cultural significance in Hinduism and Buddhism"
        ],
        teacherInstructions: [
          "Teach advanced sacred geometry concepts",
          "Demonstrate complex mandala construction techniques",
          "Guide students through 8-fold symmetry construction",
          "Facilitate cultural research and presentation"
        ],
        studentInstructions: [
          "Use compass and protractor for precise 8-fold symmetry",
          "Create at least 3 layers of repeating patterns",
          "Research the cultural meaning of your mandala design",
          "Present your findings to the class"
        ],
        resources: [
          "Compasses and protractors",
          "Graph paper",
          "Research materials",
          "Presentation boards"
        ],
        duration: 120,
        difficulty: "advanced"
      },
      {
        id: "68-fibonacci-geometry",
        title: "Fibonacci in Sacred Geometry",
        learningObjectives: [
          "Understand Fibonacci sequence in geometric forms",
          "Apply mathematical spirals to cultural designs",
          "Connect natural patterns to sacred geometry"
        ],
        teacherInstructions: [
          "Explain Fibonacci sequence with natural examples",
          "Demonstrate spiral construction techniques",
          "Guide creation of Fibonacci-based designs",
          "Connect to cultural spiral motifs (Quetzalcoatl, etc.)"
        ],
        studentInstructions: [
          "Calculate first 10 numbers in Fibonacci sequence",
          "Construct a Fibonacci spiral using squares",
          "Find examples of this pattern in nature and culture",
          "Create a design that incorporates the spiral"
        ],
        resources: [
          "Graphing paper",
          "Compasses",
          "Calculators",
          "Nature photography",
          "Cultural spiral examples"
        ],
        duration: 90,
        difficulty: "advanced"
      },
      {
        id: "68-3d-mythology",
        title: "3D Mythological Artifacts",
        relatedObjects: ["renaissance-perspective-grid", "egyptian-pyramid-blocks"],
        learningObjectives: [
          "Create accurate 3D models of mythological symbols",
          "Apply geometric principles to cultural artifact design",
          "Research and present cultural significance"
        ],
        teacherInstructions: [
          "Provide access to 3D design software or advanced materials",
          "Guide geometric accuracy in construction",
          "Facilitate research into cultural contexts",
          "Organize presentation of completed projects"
        ],
        studentInstructions: [
          "Choose a mythological symbol (Thor's hammer, Ankh, etc.)",
          "Research its cultural significance and geometric properties",
          "Build accurate 3D model using software or craft materials",
          "Present your research and construction process"
        ],
        resources: [
          "3D design software access",
          "Advanced craft materials",
          "Research databases",
          "Presentation equipment"
        ],
        duration: 180,
        difficulty: "advanced"
      }
    ],
    commonResources: [
      "Compasses and protractors",
      "Graph paper",
      "3D design software",
      "Advanced craft materials",
      "Research resources",
      "Calculators"
    ],
    safetyNotes: [
      "Ensure proper supervision of advanced tools",
      "Provide ergonomic considerations for detailed work",
      "Monitor screen time for digital design work"
    ]
  }
};
