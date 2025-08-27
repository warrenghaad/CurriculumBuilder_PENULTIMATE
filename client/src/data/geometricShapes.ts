export interface GeometricShape {
  id: string;
  name: string;
  description: string;
  properties: string[];
  culturalSignificance: string[];
  gradeLevel: string[];
  complexity: 'basic' | 'intermediate' | 'advanced';
  threedModel?: string;
}

export const geometricShapes: GeometricShape[] = [
  // Basic Shapes (K-1)
  {
    id: "circle",
    name: "Circle",
    description: "A round shape where all points are equally distant from the center",
    properties: ["Perfect symmetry", "No corners", "Continuous curve", "Represents wholeness"],
    culturalSignificance: [
      "Sun symbols in many cultures",
      "Represents eternity and cycles",
      "Sacred circles in ritual spaces",
      "Jade bi discs in Chinese culture"
    ],
    gradeLevel: ["K-1", "2-3", "4-5", "6-8"],
    complexity: "basic"
  },

  {
    id: "triangle",
    name: "Triangle",
    description: "A three-sided polygon that represents stability and power",
    properties: ["Three sides", "Three angles", "Most stable shape", "Represents hierarchy"],
    culturalSignificance: [
      "Pyramid shapes in Egypt and Mesoamerica",
      "Trinity symbols in various religions",
      "Mountain representations",
      "Divine power symbols (tridents)"
    ],
    gradeLevel: ["K-1", "2-3", "4-5", "6-8"],
    complexity: "basic"
  },

  {
    id: "square",
    name: "Square",
    description: "A four-sided polygon with equal sides and right angles",
    properties: ["Four equal sides", "Four right angles", "Perfect symmetry", "Represents earth/stability"],
    culturalSignificance: [
      "Foundation stones in architecture",
      "Earth element in many cultures",
      "Sacred geometry base form",
      "Represents material world"
    ],
    gradeLevel: ["K-1", "2-3", "4-5", "6-8"],
    complexity: "basic"
  },

  // Intermediate Shapes (2-3, 4-5)
  {
    id: "hexagon",
    name: "Hexagon",
    description: "A six-sided polygon found frequently in nature and sacred geometry",
    properties: ["Six equal sides", "Internal angles of 120°", "Tessellates perfectly", "Found in nature"],
    culturalSignificance: [
      "Honeycomb patterns",
      "Star of David formation",
      "Islamic geometric patterns",
      "Crystal structures"
    ],
    gradeLevel: ["2-3", "4-5", "6-8"],
    complexity: "intermediate"
  },

  {
    id: "octagon",
    name: "Octagon",
    description: "An eight-sided polygon significant in many spiritual traditions",
    properties: ["Eight equal sides", "Internal angles of 135°", "Represents regeneration", "Transitional form"],
    culturalSignificance: [
      "Islamic eight-fold star patterns",
      "Buddhist wheel of dharma",
      "Baptismal font shapes",
      "Renewal and rebirth symbols"
    ],
    gradeLevel: ["4-5", "6-8"],
    complexity: "intermediate"
  },

  // Advanced Shapes (4-5, 6-8)
  {
    id: "pentagram",
    name: "Pentagram",
    description: "A five-pointed star with deep mathematical and cultural significance",
    properties: ["Five-pointed star", "Golden ratio proportions", "Self-intersecting", "Pentagon at center"],
    culturalSignificance: [
      "Ancient Greek mathematical symbol",
      "Venus cycle representation",
      "Pythagorean brotherhood symbol",
      "Human body proportions (Vitruvian man)"
    ],
    gradeLevel: ["4-5", "6-8"],
    complexity: "advanced"
  },

  {
    id: "mandala",
    name: "Mandala",
    description: "Circular geometric pattern with radial symmetry used for meditation",
    properties: ["Radial symmetry", "Concentric circles", "Sacred center point", "Balance and harmony"],
    culturalSignificance: [
      "Hindu and Buddhist meditation aid",
      "Represents cosmic order",
      "Native American medicine wheels",
      "Carl Jung's psychological symbol"
    ],
    gradeLevel: ["4-5", "6-8"],
    complexity: "advanced"
  },

  // 3D Shapes
  {
    id: "tetrahedron",
    name: "Tetrahedron",
    description: "A four-faced triangular pyramid, one of the Platonic solids",
    properties: ["Four triangular faces", "Four vertices", "Six edges", "Represents fire element"],
    culturalSignificance: [
      "Platonic solid representing fire",
      "Sacred geometry foundation",
      "Crystal formations",
      "Architectural stability"
    ],
    gradeLevel: ["4-5", "6-8"],
    complexity: "advanced",
    threedModel: "/geometries/tetrahedron.gltf"
  },

  {
    id: "cube",
    name: "Cube",
    description: "A six-faced regular solid representing earth and stability",
    properties: ["Six square faces", "Eight vertices", "Twelve edges", "Represents earth element"],
    culturalSignificance: [
      "Earth element in Platonic solids",
      "Kaaba in Islamic tradition",
      "Foundation stones",
      "Dice and gaming"
    ],
    gradeLevel: ["2-3", "4-5", "6-8"],
    complexity: "intermediate",
    threedModel: "/geometries/cube.gltf"
  },

  {
    id: "octahedron",
    name: "Octahedron",
    description: "An eight-faced solid representing air and communication",
    properties: ["Eight triangular faces", "Six vertices", "Twelve edges", "Represents air element"],
    culturalSignificance: [
      "Air element in Platonic solids",
      "Crystal formations",
      "Sacred geometry meditation",
      "Architectural decorations"
    ],
    gradeLevel: ["4-5", "6-8"],
    complexity: "advanced",
    threedModel: "/geometries/octahedron.gltf"
  },

  {
    id: "icosahedron",
    name: "Icosahedron",
    description: "A twenty-faced solid representing water and emotions",
    properties: ["Twenty triangular faces", "Twelve vertices", "Thirty edges", "Represents water element"],
    culturalSignificance: [
      "Water element in Platonic solids",
      "Geodesic dome inspiration",
      "Virus and cellular structures",
      "Sacred geometry complexity"
    ],
    gradeLevel: ["6-8"],
    complexity: "advanced",
    threedModel: "/geometries/icosahedron.gltf"
  },

  {
    id: "dodecahedron",
    name: "Dodecahedron",
    description: "A twelve-faced solid representing the universe and cosmos",
    properties: ["Twelve pentagonal faces", "Twenty vertices", "Thirty edges", "Represents cosmos"],
    culturalSignificance: [
      "Universe element in Platonic solids",
      "Plato's cosmic representation",
      "Sacred geometry pinnacle",
      "Natural crystal formations"
    ],
    gradeLevel: ["6-8"],
    complexity: "advanced",
    threedModel: "/geometries/dodecahedron.gltf"
  },

  // Spiral and Organic Shapes
  {
    id: "fibonacci-spiral",
    name: "Fibonacci Spiral",
    description: "A spiral based on the Fibonacci sequence found throughout nature",
    properties: ["Golden ratio progression", "Natural growth pattern", "Self-similar", "Mathematical beauty"],
    culturalSignificance: [
      "Nautilus shell patterns",
      "Galaxy formations",
      "Plant growth patterns",
      "Divine proportion in art"
    ],
    gradeLevel: ["6-8"],
    complexity: "advanced"
  },

  {
    id: "flower-of-life",
    name: "Flower of Life",
    description: "Ancient geometric pattern of overlapping circles with deep spiritual significance",
    properties: ["Nineteen overlapping circles", "Perfect symmetry", "Contains other sacred forms", "Universal pattern"],
    culturalSignificance: [
      "Ancient Egypt temple carvings",
      "Leonardo da Vinci studies",
      "Sacred geometry foundation",
      "Universal creation symbol"
    ],
    gradeLevel: ["6-8"],
    complexity: "advanced"
  }
];
