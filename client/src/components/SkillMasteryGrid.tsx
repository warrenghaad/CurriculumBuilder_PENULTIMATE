import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Skeleton } from "./ui/skeleton";
import { 
  CheckCircle2, 
  Circle, 
  CircleDot, 
  BookOpen, 
  Sparkles,
  TrendingUp,
  Brain,
  Eye,
  Zap,
  Compass,
  Target,
  Lightbulb
} from "lucide-react";

interface SkillData {
  skillName: string;
  skillCategory: string;
  spatialComplexityLevel: number;
  masteryLevel: number;
  structuralAccuracy: number;
  representationalFlexibility: number;
  proceduralFluency: number;
  conceptualUnderstanding: number;
  strategicCompetence: number;
  adaptiveReasoning: number;
  lastPracticed: string;
  masteredAt?: string;
}

const SkillMasteryGrid: React.FC = () => {
  const [userId] = useState(1); // Mock user ID
  const [selectedEra, setSelectedEra] = useState("all");

  // Fetch skill mastery data
  const { data: skills, isLoading } = useQuery({
    queryKey: ['skills', userId],
    queryFn: async () => {
      const response = await api.get(`/api/skills/${userId}`);
      return response.data as SkillData[];
    },
  });

  // Define eras with their spatial complexity ranges
  const eras = [
    { id: "prehistory", name: "Prehistoric", scRange: [0, 1], color: "bg-amber-100" },
    { id: "mesopotamia", name: "Mesopotamian", scRange: [1, 3], color: "bg-yellow-100" },
    { id: "ancient_egypt", name: "Ancient Egypt", scRange: [2, 4], color: "bg-orange-100" },
    { id: "islamic_golden_age", name: "Islamic Golden Age", scRange: [3, 5], color: "bg-blue-100" },
  ];

  // Rubric dimension icons and colors
  const rubricDimensions = [
    { key: "structuralAccuracy", name: "Structural Accuracy", icon: CheckCircle2, color: "text-blue-600" },
    { key: "representationalFlexibility", name: "Representational Flexibility", icon: Eye, color: "text-purple-600" },
    { key: "proceduralFluency", name: "Procedural Fluency", icon: Zap, color: "text-green-600" },
    { key: "conceptualUnderstanding", name: "Conceptual Understanding", icon: Brain, color: "text-red-600" },
    { key: "strategicCompetence", name: "Strategic Competence", icon: Compass, color: "text-indigo-600" },
    { key: "adaptiveReasoning", name: "Adaptive Reasoning", icon: Lightbulb, color: "text-yellow-600" },
  ];

  // Get mastery status icon
  const getMasteryIcon = (masteryLevel: number) => {
    if (masteryLevel >= 0.9) return <CheckCircle2 className="h-5 w-5 text-green-600" />;
    if (masteryLevel >= 0.6) return <CircleDot className="h-5 w-5 text-blue-600" />;
    if (masteryLevel >= 0.3) return <Circle className="h-5 w-5 text-yellow-600" />;
    return <Circle className="h-5 w-5 text-gray-400" />;
  };

  // Get mastery color
  const getMasteryColor = (level: number) => {
    if (level >= 0.9) return "bg-green-500";
    if (level >= 0.7) return "bg-blue-500";
    if (level >= 0.5) return "bg-yellow-500";
    if (level >= 0.3) return "bg-orange-500";
    return "bg-gray-300";
  };

  // Filter skills by era
  const filteredSkills = skills?.filter((skill: SkillData) => {
    if (selectedEra === "all") return true;
    const era = eras.find(e => e.id === selectedEra);
    if (!era) return false;
    return skill.spatialComplexityLevel >= era.scRange[0] && 
           skill.spatialComplexityLevel <= era.scRange[1];
  });

  // Group skills by category
  const skillsByCategory = filteredSkills?.reduce((acc: any, skill: SkillData) => {
    if (!acc[skill.skillCategory]) {
      acc[skill.skillCategory] = [];
    }
    acc[skill.skillCategory].push(skill);
    return acc;
  }, {});

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Skill Mastery Grid</h2>
        <p className="text-gray-600">Track your geometric skill development across all eras</p>
      </div>

      {/* Era Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5" />
            <span>Filter by Era</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedEra === "all" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedEra("all")}
            >
              All Eras
            </Badge>
            {eras.map(era => (
              <Badge
                key={era.id}
                variant={selectedEra === era.id ? "default" : "outline"}
                className={`cursor-pointer ${selectedEra === era.id ? era.color : ''}`}
                onClick={() => setSelectedEra(era.id)}
              >
                {era.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skills Grid */}
      {skillsByCategory && Object.keys(skillsByCategory).length > 0 ? (
        <Tabs defaultValue={Object.keys(skillsByCategory)[0]} className="w-full">
          <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${Math.min(Object.keys(skillsByCategory).length, 4)}, 1fr)` }}>
            {Object.keys(skillsByCategory).map(category => (
              <TabsTrigger key={category} value={category} className="capitalize">
                {category.replace('_', ' ')}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(skillsByCategory).map(([category, categorySkills]: [string, any]) => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categorySkills.map((skill: SkillData, index: number) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">{skill.skillName}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              SC{skill.spatialComplexityLevel}
                            </Badge>
                            {skill.masteredAt && (
                              <Badge className="text-xs bg-green-100 text-green-800">
                                Mastered
                              </Badge>
                            )}
                          </div>
                        </div>
                        {getMasteryIcon(skill.masteryLevel)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {/* Overall Mastery */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-medium">Overall Mastery</span>
                          <span className="text-xs text-gray-500">
                            {(skill.masteryLevel * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress 
                          value={skill.masteryLevel * 100} 
                          className={`h-2`}
                        />
                      </div>

                      {/* Rubric Dimensions */}
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-gray-600">Rubric Dimensions:</p>
                        <div className="grid grid-cols-2 gap-2">
                          {rubricDimensions.map(dim => {
                            const value = skill[dim.key as keyof SkillData] as number;
                            const Icon = dim.icon;
                            return (
                              <div key={dim.key} className="flex items-center space-x-1">
                                <Icon className={`h-3 w-3 ${dim.color}`} />
                                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                                  <div 
                                    className={`h-1.5 rounded-full ${getMasteryColor(value)}`}
                                    style={{ width: `${value * 100}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-500">
                                  {(value * 100).toFixed(0)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Last Practiced */}
                      {skill.lastPracticed && (
                        <p className="text-xs text-gray-500">
                          Last practiced: {new Date(skill.lastPracticed).toLocaleDateString()}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Skills Tracked Yet</h3>
            <p className="text-sm text-gray-500">
              Complete activities and assessments to start tracking your skill mastery
            </p>
          </CardContent>
        </Card>
      )}

      {/* Summary Stats */}
      {skills && skills.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Mastery Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{skills.length}</div>
                <div className="text-xs text-gray-600">Total Skills</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {skills.filter((s: SkillData) => s.masteryLevel >= 0.9).length}
                </div>
                <div className="text-xs text-gray-600">Mastered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {skills.filter((s: SkillData) => s.masteryLevel >= 0.6 && s.masteryLevel < 0.9).length}
                </div>
                <div className="text-xs text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round(skills.reduce((acc: number, s: SkillData) => acc + s.masteryLevel, 0) / skills.length * 100)}%
                </div>
                <div className="text-xs text-gray-600">Avg Mastery</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SkillMasteryGrid;