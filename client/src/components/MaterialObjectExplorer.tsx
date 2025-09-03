import React, { useState, useMemo, Suspense } from "react";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { useMaterialCulture } from "../lib/hooks/useApi";
import { type MaterialCulture } from "../lib/api";
import { 
  Search, 
  Filter, 
  Eye, 
  Book, 
  Compass, 
  Ruler,
  Target,
  Layers,
  Rotate3d,
  Zap,
  Maximize,
  Loader2
} from "lucide-react";

// Simple 3D shape renderer for visualizing geometric concepts
const GeometricShapeViewer: React.FC<{ concepts: string[] }> = ({ concepts }) => {
  const renderGeometricShape = () => {
    const hasCircle = concepts.some(c => c.toLowerCase().includes('circle'));
    const hasTriangle = concepts.some(c => c.toLowerCase().includes('triangle'));
    const hasSquare = concepts.some(c => c.toLowerCase().includes('square') || c.toLowerCase().includes('rectangle'));
    const hasSymmetry = concepts.some(c => c.toLowerCase().includes('symmetry'));

    if (hasCircle) {
      return (
        <mesh>
          <cylinderGeometry args={[1, 1, 0.2, 32]} />
          <meshStandardMaterial color="#4f46e5" transparent opacity={0.8} />
        </mesh>
      );
    }
    
    if (hasTriangle) {
      return (
        <mesh>
          <coneGeometry args={[1, 1.5, 3]} />
          <meshStandardMaterial color="#7c3aed" transparent opacity={0.8} />
        </mesh>
      );
    }
    
    if (hasSquare) {
      return (
        <mesh>
          <boxGeometry args={[1.5, 1.5, 0.3]} />
          <meshStandardMaterial color="#dc2626" transparent opacity={0.8} />
        </mesh>
      );
    }

    // Default shape for complex geometries
    return (
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#059669" transparent opacity={0.8} />
      </mesh>
    );
  };

  return (
    <group>
      {renderGeometricShape()}
      {/* Add symmetry indicators if applicable */}
      {concepts.some(c => c.toLowerCase().includes('symmetry')) && (
        <>
          <mesh position={[0, 0, 0.5]}>
            <planeGeometry args={[0.05, 2]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.5]} rotation={[0, 0, Math.PI / 2]}>
            <planeGeometry args={[0.05, 2]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
          </mesh>
        </>
      )}
    </group>
  );
};

const MaterialObjectExplorer: React.FC = () => {
  const { currentGrade, selectedCivilization } = useCurriculum();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedObject, setSelectedObject] = useState<MaterialCulture | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch material culture data from API
  const { 
    data: materialCultureData = [], 
    isLoading, 
    error 
  } = useMaterialCulture({
    periodId: selectedCivilization?.id
  });

  // Filter objects based on current selections
  const filteredObjects = useMemo(() => {
    let objects = materialCultureData;

    // Filter by category/type
    if (selectedCategory !== "all") {
      objects = objects.filter(obj => obj.type === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      objects = objects.filter(obj => 
        obj.name.toLowerCase().includes(query) ||
        obj.description.toLowerCase().includes(query) ||
        obj.type.toLowerCase().includes(query) ||
        obj.mathematicalConcepts.some(concept => concept.toLowerCase().includes(query))
      );
    }

    return objects;
  }, [materialCultureData, selectedCategory, searchQuery]);

  const categories = [
    { id: "all", label: "All Objects", icon: "🔍" },
    { id: "tools", label: "Tools", icon: "🔧" },
    { id: "architecture", label: "Architecture", icon: "🏛️" },
    { id: "art", label: "Art", icon: "🎨" },
    { id: "measurement", label: "Measurement", icon: "📏" },
    { id: "mechanical", label: "Mechanical", icon: "⚙️" },
    { id: "religious", label: "Religious", icon: "🕉️" }
  ];

  const openObjectModal = (object: MaterialObject) => {
    setSelectedObject(object);
    setIsModalOpen(true);
  };

  const getConceptIcon = (concept: string) => {
    if (concept.toLowerCase().includes('circle')) return <Target className="h-4 w-4" />;
    if (concept.toLowerCase().includes('symmetry')) return <Rotate3d className="h-4 w-4" />;
    if (concept.toLowerCase().includes('perspective')) return <Eye className="h-4 w-4" />;
    if (concept.toLowerCase().includes('tessellation')) return <Layers className="h-4 w-4" />;
    return <Compass className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center space-x-3">
            <span className="text-5xl animate-bounce">🏺</span>
            <span>Material Object Explorer</span>
          </h2>
          <p className="text-amber-100 text-lg max-w-2xl mx-auto">
            Journey through time and discover how ancient civilizations used geometric principles in their daily objects and sacred artifacts
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search objects, concepts, or civilizations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center space-x-1"
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Results Summary */}
      <div className="text-center">
        <Badge variant="secondary" className="px-3 py-1">
          {filteredObjects.length} objects found for Grade {currentGrade}
          {selectedCivilization && ` in ${selectedCivilization.name}`}
        </Badge>
      </div>

      {/* Objects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredObjects.map((object) => (
          <Card key={object.id} className="hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:scale-105 bg-gradient-to-br from-white to-gray-50 border-2 hover:border-amber-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="text-3xl">{object.emoji}</div>
                <Badge 
                  variant="outline" 
                  className="text-xs"
                  style={{ backgroundColor: selectedCivilization?.color || '#f3f4f6' }}
                >
                  {object.period}
                </Badge>
              </div>
              <CardTitle className="text-lg leading-tight">{object.title}</CardTitle>
              <p className="text-sm text-gray-600">{object.civilization}</p>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-700 line-clamp-2">
                {object.description}
              </p>

              {/* Geometric Concepts */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-800 flex items-center space-x-1">
                  <Compass className="h-3 w-3" />
                  <span>Geometric Concepts</span>
                </h4>
                <div className="flex flex-wrap gap-1">
                  {object.geometricProperties.slice(0, 3).map((prop, index) => (
                    <Badge key={index} variant="secondary" className="text-xs flex items-center space-x-1">
                      {getConceptIcon(prop.concept)}
                      <span>{prop.concept}</span>
                    </Badge>
                  ))}
                  {object.geometricProperties.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{object.geometricProperties.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Educational Value */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-800 flex items-center space-x-1">
                  <Book className="h-3 w-3" />
                  <span>Learning Focus</span>
                </h4>
                <p className="text-xs text-gray-600">
                  {object.educationalValue[0]}
                </p>
              </div>

              <Button 
                onClick={() => openObjectModal(object)}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white transform transition-all duration-200 hover:scale-105"
                size="sm"
              >
                <Eye className="h-4 w-4 mr-2" />
                Explore Object
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredObjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No objects found</h3>
          <p className="text-gray-500">
            Try adjusting your search terms or filters to discover more artifacts.
          </p>
        </div>
      )}

      {/* Object Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedObject && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-4xl">{selectedObject.emoji}</div>
                  <div>
                    <DialogTitle className="text-2xl">{selectedObject.title}</DialogTitle>
                    <p className="text-lg text-gray-600">
                      {selectedObject.civilization} • {selectedObject.period}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="geometry">Geometry</TabsTrigger>
                  <TabsTrigger value="activities">Activities</TabsTrigger>
                  <TabsTrigger value="context">Context</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Book className="h-5 w-5" />
                        <span>Description</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {selectedObject.description}
                      </p>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-2">Historical Context</h4>
                        <p className="text-blue-800 text-sm">
                          {selectedObject.historicalContext}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Target className="h-5 w-5" />
                        <span>Educational Value</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {selectedObject.educationalValue.map((value, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-gray-700">{value}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="geometry" className="space-y-4">
                  {/* 3D Geometric Visualization */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Maximize className="h-5 w-5" />
                        <span>3D Geometric Visualization</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
                        <Suspense fallback={
                          <div className="flex items-center justify-center h-full">
                            <div className="text-center">
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
                              <p className="text-sm text-gray-600">Loading 3D shape...</p>
                            </div>
                          </div>
                        }>
                          <Canvas camera={{ position: [3, 3, 3], fov: 60 }}>
                            <color attach="background" args={["#f8fafc"]} />
                            <ambientLight intensity={0.6} />
                            <directionalLight position={[10, 10, 5]} intensity={0.8} />
                            <GeometricShapeViewer 
                              concepts={selectedObject.geometricProperties.map(p => p.concept)} 
                            />
                            <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} />
                            <Environment preset="studio" />
                          </Canvas>
                        </Suspense>
                      </div>
                      <p className="text-xs text-gray-600 mt-2 text-center">
                        ↻ Drag to rotate • 🔍 Scroll to zoom
                      </p>
                    </CardContent>
                  </Card>

                  {selectedObject.geometricProperties.map((property, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          {getConceptIcon(property.concept)}
                          <span>{property.concept}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-gray-700">{property.description}</p>
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <h5 className="font-medium text-green-900 mb-1">Visual Example</h5>
                          <p className="text-sm text-green-800">{property.visualExample}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-sm text-gray-600">Relevant for grades:</span>
                          {property.gradeRelevance.map((grade, gradeIndex) => (
                            <Badge 
                              key={gradeIndex} 
                              variant={grade === currentGrade ? "default" : "outline"}
                              className="text-xs"
                            >
                              {grade}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="activities" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-base">
                          <Layers className="h-4 w-4" />
                          <span>Decomposition</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedObject.activities.decomposition.map((activity, index) => (
                            <li key={index} className="text-sm text-gray-700">
                              • {activity}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-base">
                          <Compass className="h-4 w-4" />
                          <span>Construction</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedObject.activities.construction.map((activity, index) => (
                            <li key={index} className="text-sm text-gray-700">
                              • {activity}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-base">
                          <Ruler className="h-4 w-4" />
                          <span>Analysis</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedObject.activities.analysis.map((activity, index) => (
                            <li key={index} className="text-sm text-gray-700">
                              • {activity}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-base">
                          <Zap className="h-4 w-4" />
                          <span>Cultural</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedObject.activities.cultural.map((activity, index) => (
                            <li key={index} className="text-sm text-gray-700">
                              • {activity}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="context" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Interactive Elements</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedObject.interactiveElements.map((element, index) => (
                          <div key={index} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                            <p className="text-sm text-purple-800">🎮 {element}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {selectedObject.crossReferences.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Related Objects</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {selectedObject.crossReferences.map((ref, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              🔗 {ref.replace('-', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {selectedObject.imageSource && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Source Reference</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600">
                          📚 {selectedObject.imageSource}
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MaterialObjectExplorer;