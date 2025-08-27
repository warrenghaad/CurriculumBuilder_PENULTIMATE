import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { curriculumData } from "../data/curriculumData";
import { 
  Users, 
  Download, 
  BookOpen, 
  Target, 
  CheckSquare, 
  Clock, 
  AlertTriangle,
  FileText,
  Printer,
  Globe,
  Settings
} from "lucide-react";

const TeacherResources: React.FC = () => {
  const { currentGrade } = useCurriculum();
  const [selectedLesson, setSelectedLesson] = useState<any>(null);

  const gradeData = curriculumData[currentGrade as keyof typeof curriculumData];

  if (!gradeData) {
    return (
      <div className="text-center py-8 text-gray-500">
        <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>No teacher resources available for this grade level.</p>
      </div>
    );
  }

  const assessmentRubrics = {
    "K-1": [
      { criterion: "Shape Recognition", levels: ["Identifies 1-2 basic shapes", "Identifies 3+ basic shapes", "Identifies and names all basic shapes"] },
      { criterion: "Cultural Understanding", levels: ["Shows basic interest", "Connects shapes to symbols", "Explains cultural significance"] },
      { criterion: "Participation", levels: ["Needs encouragement", "Participates willingly", "Leads activities"] }
    ],
    "2-3": [
      { criterion: "Shape Decomposition", levels: ["Identifies some components", "Decomposes simple figures", "Decomposes complex figures"] },
      { criterion: "Cultural Context", levels: ["Basic recognition", "Makes connections", "Explains relationships"] },
      { criterion: "Storytelling", levels: ["Simple descriptions", "Basic narratives", "Rich, detailed stories"] }
    ],
    "4-5": [
      { criterion: "3D Construction", levels: ["Basic attempts", "Accurate models", "Creative extensions"] },
      { criterion: "Sacred Geometry", levels: ["Recognizes patterns", "Understands concepts", "Applies principles"] },
      { criterion: "Mathematical Precision", levels: ["Approximate measurements", "Accurate construction", "Precise calculations"] }
    ],
    "6-8": [
      { criterion: "Mandala Construction", levels: ["Basic symmetry", "Complex patterns", "Mathematical precision"] },
      { criterion: "Cultural Research", levels: ["Basic facts", "Detailed understanding", "Comparative analysis"] },
      { criterion: "Presentation Skills", levels: ["Basic explanation", "Clear presentation", "Engaging delivery"] }
    ]
  };

  const currentRubrics = assessmentRubrics[currentGrade as keyof typeof assessmentRubrics] || [];

  const crossCurricularConnections = [
    {
      subject: "History",
      connections: [
        "Timeline of geometric developments",
        "Cultural contexts of ancient civilizations",
        "Historical significance of architectural achievements"
      ]
    },
    {
      subject: "Art",
      connections: [
        "Pattern recognition and creation",
        "Color symbolism in different cultures",
        "Artistic techniques in geometric design"
      ]
    },
    {
      subject: "Science",
      connections: [
        "Fibonacci sequences in nature",
        "Geometric structures in architecture",
        "Mathematical patterns in natural phenomena"
      ]
    },
    {
      subject: "Language Arts",
      connections: [
        "Vocabulary development (geometric terms)",
        "Storytelling about mythological symbols",
        "Research and presentation skills"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Teacher Resources - Grade {currentGrade}
        </h2>
        <p className="text-gray-600">
          Comprehensive materials and guidance for {gradeData.focus}
        </p>
      </div>

      <Tabs defaultValue="lesson-plans" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="lesson-plans">Lesson Plans</TabsTrigger>
          <TabsTrigger value="assessment">Assessment</TabsTrigger>
          <TabsTrigger value="resources">Materials</TabsTrigger>
          <TabsTrigger value="cross-curricular">Integration</TabsTrigger>
        </TabsList>

        {/* Lesson Plans */}
        <TabsContent value="lesson-plans" className="space-y-4">
          {gradeData.activities.map((activity: any, index: number) => (
            <Card key={activity.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>{activity.title}</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">
                      <Clock className="h-3 w-3 mr-1" />
                      45-60 min
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => setSelectedLesson(selectedLesson === activity.id ? null : activity.id)}
                    >
                      {selectedLesson === activity.id ? "Hide Details" : "View Details"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              {selectedLesson === activity.id && (
                <CardContent className="space-y-4">
                  {/* Learning Objectives */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center space-x-2">
                      <Target className="h-4 w-4" />
                      <span>Learning Objectives</span>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                      {activity.learningObjectives.map((objective: string, objIndex: number) => (
                        <li key={objIndex}>{objective}</li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  {/* Teacher Instructions */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>Teacher Instructions</span>
                    </h4>
                    <div className="space-y-2">
                      {activity.teacherInstructions.map((instruction: string, instIndex: number) => (
                        <div key={instIndex} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                          <p className="text-sm text-blue-800">{instruction}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Student Instructions */}
                  <div>
                    <h4 className="font-semibold mb-2">Student Activity Steps</h4>
                    <div className="space-y-2">
                      {activity.studentInstructions.map((instruction: string, stepIndex: number) => (
                        <div key={stepIndex} className="flex items-start space-x-3 p-2 bg-gray-50 rounded-lg">
                          <Badge variant="outline" className="mt-0.5">
                            {stepIndex + 1}
                          </Badge>
                          <p className="text-sm text-gray-700">{instruction}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Resources and Materials */}
                  {activity.resources && (
                    <div>
                      <h4 className="font-semibold mb-2">Required Materials</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {activity.resources.map((resource: string, resIndex: number) => (
                          <div key={resIndex} className="flex items-center space-x-2 p-2 bg-yellow-50 rounded border border-yellow-200">
                            <CheckSquare className="h-3 w-3 text-yellow-600" />
                            <span className="text-sm text-yellow-800">{resource}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Safety and Accessibility Notes */}
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center space-x-2 text-orange-900">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Safety & Accessibility Notes</span>
                    </h4>
                    <ul className="list-disc list-inside text-sm text-orange-800 space-y-1">
                      <li>Supervise use of scissors, compasses, and craft tools</li>
                      <li>Provide alternative materials for students with fine motor difficulties</li>
                      <li>Ensure activities are accessible to diverse learning styles</li>
                      <li>Offer verbal descriptions for visually impaired students</li>
                    </ul>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </TabsContent>

        {/* Assessment */}
        <TabsContent value="assessment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Assessment Rubrics for Grade {currentGrade}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {currentRubrics.map((rubric, index) => (
                  <div key={index}>
                    <h4 className="font-semibold mb-3 text-gray-900">{rubric.criterion}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {rubric.levels.map((level, levelIndex) => (
                        <div key={levelIndex} className="p-3 border rounded-lg">
                          <div className="font-medium text-sm mb-1">
                            Level {levelIndex + 1}
                          </div>
                          <p className="text-sm text-gray-600">{level}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assessment Ideas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <h5 className="font-medium text-green-900 mb-1">Formative Assessment</h5>
                  <p className="text-sm text-green-800">
                    Use observation checklists during activities to track understanding of shape properties and cultural connections.
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-blue-900 mb-1">Summative Assessment</h5>
                  <p className="text-sm text-blue-800">
                    Students create a portfolio showcasing their geometric constructions and cultural research.
                  </p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <h5 className="font-medium text-purple-900 mb-1">Peer Assessment</h5>
                  <p className="text-sm text-purple-800">
                    Students present their work to classmates and provide constructive feedback on geometric accuracy.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials and Resources */}
        <TabsContent value="resources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Download className="h-5 w-5" />
                <span>Downloadable Resources</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center space-x-2 p-4">
                  <Printer className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">Printable Templates</div>
                    <div className="text-xs text-gray-600">Shape decomposition worksheets</div>
                  </div>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 p-4">
                  <FileText className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">Assessment Rubrics</div>
                    <div className="text-xs text-gray-600">Grade-specific evaluation forms</div>
                  </div>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 p-4">
                  <Globe className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">Cultural Artifact Images</div>
                    <div className="text-xs text-gray-600">High-resolution reference materials</div>
                  </div>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 p-4">
                  <Settings className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">Digital Tool Guides</div>
                    <div className="text-xs text-gray-600">GeoGebra integration instructions</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended Materials by Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(curriculumData).map(([grade, data]) => (
                  <div key={grade} className="border-l-4 border-indigo-400 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Grade {grade}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      {data.commonResources.map((resource: string, index: number) => (
                        <div key={index} className="p-2 bg-gray-50 rounded text-center">
                          {resource}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cross-Curricular Integration */}
        <TabsContent value="cross-curricular" className="space-y-4">
          {crossCurricularConnections.map((subject, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>Integration with {subject.subject}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {subject.connections.map((connection, connIndex) => (
                    <li key={connIndex} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700">{connection}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle>Digital Integration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <h5 className="font-medium text-blue-900 mb-1">GeoGebra Activities</h5>
                <p className="text-sm text-blue-800">
                  Use interactive geometry software for advanced shape manipulation and construction activities.
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <h5 className="font-medium text-green-900 mb-1">Virtual Museum Tours</h5>
                <p className="text-sm text-green-800">
                  Explore geometric patterns in cultural artifacts through online museum collections.
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <h5 className="font-medium text-purple-900 mb-1">Interactive Timelines</h5>
                <p className="text-sm text-purple-800">
                  Use digital timeline tools to visualize the evolution of geometric concepts across civilizations.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherResources;
