import React, { useState, useMemo } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { TreePine, Circle, ChevronRight, Loader2, Filter, BookOpen, Star } from "lucide-react";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { useMyths, useNarrativeArcs, useMotifs, useCulturalPeriods } from "../lib/hooks/useApi";

interface MythNode {
  mythId: string;
  nodeOrder: number;
  role: string;
  myth?: any;
}

interface NarrativeArc {
  id: string;
  name: string;
  drivingTheme: string;
  startingSpatialComplexity: number;
  endingSpatialComplexity: number;
  educationalObjective: string;
  mathematicalProgression: string;
  culturalEvolution: string;
  mythNodes?: MythNode[];
}

const ArcExplorer: React.FC = () => {
  const { currentGrade } = useCurriculum();
  const [selectedArc, setSelectedArc] = useState<string | null>(null);
  const [spatialComplexityFilter, setSpatialComplexityFilter] = useState<string>("all");
  const [archetypeFilter, setArchetypeFilter] = useState<string>("all");
  const [selectedMythId, setSelectedMythId] = useState<string | null>(null);

  // Create myth filters based on current selections
  const mythFilters = useMemo(() => {
    const filters: any = {};
    if (archetypeFilter !== "all") filters.archetype = archetypeFilter;
    if (spatialComplexityFilter !== "all") filters.spatialComplexity = parseInt(spatialComplexityFilter);
    if (currentGrade) filters.gradeLevel = currentGrade;
    return filters;
  }, [archetypeFilter, spatialComplexityFilter, currentGrade]);

  // Fetch data from enhanced APIs
  const { data: narrativeArcs = [], isLoading: arcsLoading } = useNarrativeArcs();
  const { data: allMyths = [], isLoading: mythsLoading } = useMyths(mythFilters);
  const { data: motifs = [], isLoading: motifsLoading } = useMotifs();
  const { data: culturalPeriods = [] } = useCulturalPeriods();

  // Filter arcs based on grade level and spatial complexity
  const filteredArcs = useMemo(() => {
    const gradeComplexityMax = {
      "K-1": 2,
      "2-3": 3,
      "4-5": 4,
      "6-8": 5
    };
    
    const maxComplexity = gradeComplexityMax[currentGrade as keyof typeof gradeComplexityMax] || 5;
    
    return narrativeArcs.filter((arc: NarrativeArc) => 
      arc.startingSpatialComplexity <= maxComplexity &&
      (spatialComplexityFilter === "all" || 
       arc.endingSpatialComplexity <= parseInt(spatialComplexityFilter))
    );
  }, [narrativeArcs, currentGrade, spatialComplexityFilter]);

  // Get myths for selected arc with enhanced filtering
  const arcMyths = useMemo(() => {
    if (!selectedArc) return [];
    
    const arc = narrativeArcs.find((a: NarrativeArc) => a.id === selectedArc);
    if (!arc?.mythNodes) return [];
    
    let filteredNodes = arc.mythNodes
      .map((node: MythNode) => ({
        ...node,
        myth: allMyths.find((m: any) => m.id === node.mythId)
      }))
      .filter((node: MythNode) => node.myth);
    
    // Apply additional filters to myth nodes
    if (archetypeFilter !== "all") {
      filteredNodes = filteredNodes.filter((node: MythNode) => 
        node.myth?.archetype === archetypeFilter
      );
    }
    
    if (spatialComplexityFilter !== "all") {
      const maxComplexity = parseInt(spatialComplexityFilter);
      filteredNodes = filteredNodes.filter((node: MythNode) => 
        (node.myth?.spatialComplexity || 0) <= maxComplexity
      );
    }
    
    return filteredNodes.sort((a: MythNode, b: MythNode) => a.nodeOrder - b.nodeOrder);
  }, [selectedArc, narrativeArcs, allMyths, archetypeFilter, spatialComplexityFilter]);

  // Get selected myth details
  const selectedMyth = useMemo(() => {
    return allMyths.find((m: any) => m.id === selectedMythId);
  }, [selectedMythId, allMyths]);

  // Get unique archetypes for filtering
  const uniqueArchetypes = useMemo(() => {
    const archetypes = new Set(allMyths.map((m: any) => m.archetype).filter(Boolean));
    return Array.from(archetypes);
  }, [allMyths]);

  const isLoading = arcsLoading || mythsLoading || motifsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        <span className="ml-2 text-gray-600">Loading Tree of Patterns...</span>
      </div>
    );
  }

  const getSpatialComplexityColor = (sc: number) => {
    const colors = [
      "bg-amber-100 text-amber-800",    // SC 0
      "bg-emerald-100 text-emerald-800", // SC 1
      "bg-blue-100 text-blue-800",     // SC 2
      "bg-purple-100 text-purple-800", // SC 3
      "bg-rose-100 text-rose-800",     // SC 4
      "bg-indigo-100 text-indigo-800"  // SC 5
    ];
    return colors[sc] || "bg-gray-100 text-gray-800";
  };

  const getSpatialComplexityBgColor = (sc: number) => {
    const bgColors = [
      "bg-amber-600",    // SC 0
      "bg-emerald-600", // SC 1
      "bg-blue-600",     // SC 2
      "bg-purple-600", // SC 3
      "bg-rose-600",     // SC 4
      "bg-indigo-600"  // SC 5
    ];
    return bgColors[sc] || "bg-gray-600";
  };

  const getArchetypeIcon = (archetype: string) => {
    const icons: { [key: string]: any } = {
      discovery: Star,
      sacred_geometry: Circle,
      architectural_challenge: TreePine,
      first_tool: Circle,
      wisdom_seeker: BookOpen
    };
    const Icon = icons[archetype] || Circle;
    return <Icon className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Tree of Patterns Explorer
        </h2>
        <p className="text-gray-600">
          Discover how mathematical patterns grew across civilizations through mythological narratives
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Exploration Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Maximum Spatial Complexity
              </label>
              <Select value={spatialComplexityFilter} onValueChange={setSpatialComplexityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="1">Level 1 (Basic Shapes)</SelectItem>
                  <SelectItem value="2">Level 2 (Measurement)</SelectItem>
                  <SelectItem value="3">Level 3 (Proportion)</SelectItem>
                  <SelectItem value="4">Level 4 (Symmetry)</SelectItem>
                  <SelectItem value="5">Level 5 (Advanced)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Myth Archetype
              </label>
              <Select value={archetypeFilter} onValueChange={setArchetypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All archetypes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Archetypes</SelectItem>
                  {uniqueArchetypes.map((archetype) => (
                    <SelectItem key={archetype} value={archetype}>
                      {archetype.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grade Level: {currentGrade}
              </label>
              <div className="text-sm text-gray-500 pt-2">
                Showing arcs appropriate for your grade level
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Narrative Arcs (Tree Branches) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TreePine className="h-5 w-5 text-emerald-600" />
              Narrative Branches ({filteredArcs.length} arcs)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredArcs.length > 0 ? (
              filteredArcs.map((arc: NarrativeArc) => (
                <div
                  key={arc.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedArc === arc.id
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-emerald-300 hover:bg-emerald-25"
                  }`}
                  onClick={() => setSelectedArc(arc.id)}
                >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{arc.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{arc.drivingTheme}</p>
                    
                    {/* Spatial Complexity Range */}
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={getSpatialComplexityColor(arc.startingSpatialComplexity)}>
                        SC {arc.startingSpatialComplexity}
                      </Badge>
                      <ChevronRight className="h-3 w-3 text-gray-400" />
                      <Badge className={getSpatialComplexityColor(arc.endingSpatialComplexity)}>
                        SC {arc.endingSpatialComplexity}
                      </Badge>
                    </div>

                    {/* Educational objective */}
                    <p className="text-xs text-gray-500 mt-2">
                      <strong>Learning Goal:</strong> {arc.educationalObjective}
                    </p>
                  </div>
                  {selectedArc === arc.id && (
                    <ChevronRight className="h-5 w-5 text-emerald-600" />
                  )}
                </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Filter className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p>No narrative arcs match the current filters</p>
                <p className="text-sm mt-1">Try adjusting your spatial complexity or grade level settings</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Arc Details & Myth Nodes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Circle className="h-5 w-5 text-blue-600" />
              {selectedArc ? "Myth Journey Nodes" : "Select a Branch to Explore"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedArc ? (
              <div className="space-y-4">
                {arcMyths.length > 0 ? (
                  arcMyths.map((node: MythNode, index: number) => (
                    <div key={node.mythId} className="relative">
                      {/* Connection line */}
                      {index < arcMyths.length - 1 && (
                        <div className="absolute left-4 top-12 w-0.5 h-16 bg-gradient-to-b from-blue-300 to-purple-300" />
                      )}
                      
                      <div
                        className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                          selectedMythId === node.mythId
                            ? "bg-blue-50 border border-blue-200"
                            : "hover:bg-gray-50 border border-transparent"
                        }`}
                        onClick={() => setSelectedMythId(node.mythId)}
                      >
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full text-white font-medium text-sm ${
                          getSpatialComplexityBgColor(node.myth?.spatialComplexity || 0)
                        }`}>
                          {node.nodeOrder}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {getArchetypeIcon(node.myth?.archetype || 'discovery')}
                            <h4 className="font-medium text-gray-900">{node.myth?.title}</h4>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{node.myth?.description}</p>
                          
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {node.role.replace(/_/g, ' ')}
                            </Badge>
                            <Badge className={getSpatialComplexityColor(node.myth?.spatialComplexity || 0)}>
                              SC {node.myth?.spatialComplexity}
                            </Badge>
                            {node.myth?.periodId && (
                              <Badge variant="outline" className="text-xs">
                                {culturalPeriods.find((p: any) => p.id === node.myth.periodId)?.name || node.myth.periodId}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Filter className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                    <p>No myths match the current filters</p>
                    <p className="text-sm mt-1">Try adjusting your archetype or complexity filters</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <TreePine className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p>Choose a narrative branch to explore its mythological journey</p>
                <p className="text-sm mt-1">Each branch shows how mathematical concepts evolved across civilizations</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Selected Myth Details */}
      {selectedMyth && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getArchetypeIcon(selectedMyth.archetype || 'discovery')}
              Myth Details: {selectedMyth.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Story & Context</h4>
                <p className="text-gray-700 mb-4">{selectedMyth.storyContent}</p>
                
                <h4 className="font-medium text-gray-900 mb-2">Cultural Context</h4>
                <p className="text-gray-600 text-sm mb-4">{selectedMyth.culturalContext}</p>
                
                <h4 className="font-medium text-gray-900 mb-2">Moral Lesson</h4>
                <p className="text-emerald-700 text-sm font-medium">{selectedMyth.moralLesson}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Mathematical Elements</h4>
                <div className="space-y-2 mb-4">
                  <div className="flex flex-wrap gap-1">
                    {selectedMyth.geometricElements?.map((element: string) => (
                      <Badge key={element} variant="outline" className="text-xs">
                        {element.replace(/_/g, ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <h4 className="font-medium text-gray-900 mb-2">Educational Objective</h4>
                <p className="text-blue-700 text-sm mb-4">{selectedMyth.educationalObjective}</p>
                
                <h4 className="font-medium text-gray-900 mb-2">Attributes</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Grade Levels:</span>
                    <div className="flex gap-1">
                      {selectedMyth.gradeAppropriate?.map((grade: string) => (
                        <Badge key={grade} variant="outline" className="text-xs">
                          {grade}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Mathematical Theme:</span>
                    <Badge className="text-xs">
                      {selectedMyth.mathematicalTheme?.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ArcExplorer;