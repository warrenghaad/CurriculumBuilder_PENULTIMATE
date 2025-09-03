import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { curriculumData } from "../data/curriculumData";
import { materialObjects } from "../data/materialObjects";
import { Play, Download, CheckCircle, Circle, Users, Target, BookOpen, Archive } from "lucide-react";

const ActivityPanel: React.FC = () => {
  const { currentGrade, selectedCivilization, completeActivity, isActivityCompleted } = useCurriculum();
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [activeStep, setActiveStep] = useState(0);

  const gradeActivities = curriculumData[currentGrade as keyof typeof curriculumData];

  if (!gradeActivities) {
    return (
      <div className="text-center py-8 text-gray-500">
        <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>No activities available for this grade level.</p>
      </div>
    );
  }

  const handleStartActivity = (activity: any) => {
    setSelectedActivity(activity);
    setActiveStep(0);
  };

  const handleCompleteStep = () => {
    if (selectedActivity && activeStep < selectedActivity.studentInstructions.length - 1) {
      setActiveStep(activeStep + 1);
    } else if (selectedActivity) {
      completeActivity(selectedActivity.id);
      setSelectedActivity(null);
      setActiveStep(0);
    }
  };

  const handleCompleteActivity = () => {
    if (selectedActivity) {
      completeActivity(selectedActivity.id);
      setSelectedActivity(null);
      setActiveStep(0);
    }
  };

  if (selectedActivity) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>{selectedActivity.title}</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">
                Step {activeStep + 1} of {selectedActivity.studentInstructions.length}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedActivity(null)}
              >
                Back to Activities
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((activeStep + 1) / selectedActivity.studentInstructions.length) * 100}%`
              }}
            ></div>
          </div>

          {/* Current Step */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">
              Step {activeStep + 1}: Current Task
            </h3>
            <p className="text-blue-800">
              {selectedActivity.studentInstructions[activeStep]}
            </p>
          </div>

          {/* Activity Objective */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Learning Objective</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
              {selectedActivity.learningObjectives.map((objective: string, index: number) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </div>

          {/* Teacher Instructions (if available) */}
          {selectedActivity.teacherInstructions && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-2 flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Teacher Guidance</span>
              </h4>
              <div className="text-sm text-green-800 space-y-1">
                {selectedActivity.teacherInstructions.map((instruction: string, index: number) => (
                  <p key={index}>• {instruction}</p>
                ))}
              </div>
            </div>
          )}

          {/* Resources */}
          {selectedActivity.resources && (
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-900 mb-2">Required Resources</h4>
              <div className="flex flex-wrap gap-2">
                {selectedActivity.resources.map((resource: string, index: number) => (
                  <Badge key={index} variant="outline" className="bg-white">
                    {resource}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Related Material Objects */}
          {selectedActivity.relatedObjects && selectedActivity.relatedObjects.length > 0 && (
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-2 flex items-center space-x-2">
                <Archive className="h-4 w-4" />
                <span>Related Historical Objects</span>
              </h4>
              <div className="space-y-2">
                {selectedActivity.relatedObjects.map((objectId: string) => {
                  const obj = materialObjects.find(o => o.id === objectId);
                  return obj ? (
                    <div key={objectId} className="flex items-start space-x-3 p-2 bg-white rounded border">
                      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-xs">
                        {obj.imageUrl ? "📷" : "🏺"}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm text-purple-900">{obj.name}</p>
                        <p className="text-xs text-purple-700">{obj.civilization} • {obj.period}</p>
                        <p className="text-xs text-gray-600 mt-1">{obj.description.slice(0, 80)}...</p>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
              <p className="text-xs text-purple-600 mt-2">
                💡 These historical objects show how {selectedActivity.title.toLowerCase()} was used in real cultures
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
            >
              Previous Step
            </Button>
            
            <div className="flex items-center space-x-2">
              {activeStep < selectedActivity.studentInstructions.length - 1 ? (
                <Button onClick={handleCompleteStep}>
                  Complete Step & Continue
                </Button>
              ) : (
                <Button onClick={handleCompleteActivity} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Complete Activity
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center space-x-3">
            <span className="text-5xl animate-pulse">🎯</span>
            <span>Activities for Grade {currentGrade}</span>
          </h2>
          <p className="text-rose-100 text-lg max-w-3xl mx-auto">
            {gradeActivities.focus}
          </p>
        </div>
      </div>

      <Tabs defaultValue="activities" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-rose-100 to-pink-100 p-1 rounded-xl shadow-md">
          <TabsTrigger 
            value="activities" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500 data-[state=active]:to-pink-500 data-[state=active]:text-white transition-all duration-300 rounded-lg font-medium"
          >
            🎯 Practice Activities
          </TabsTrigger>
          <TabsTrigger 
            value="resources" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white transition-all duration-300 rounded-lg font-medium"
          >
            📚 Additional Resources
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="space-y-6">
          {gradeActivities.activities.map((activity: any, index: number) => (
            <Card key={activity.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50 border-2 hover:border-rose-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2">
                      {isActivityCompleted(activity.id) ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400" />
                      )}
                      <span>{activity.title}</span>
                    </div>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={isActivityCompleted(activity.id) ? "default" : "secondary"}
                      className={isActivityCompleted(activity.id) ? "bg-green-600" : ""}
                    >
                      {isActivityCompleted(activity.id) ? "Completed" : "Not Started"}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => handleStartActivity(activity)}
                      disabled={isActivityCompleted(activity.id)}
                      className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white transition-all duration-200 transform hover:scale-105"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      {isActivityCompleted(activity.id) ? "Review" : "Start"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Learning Objectives:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      {activity.learningObjectives.map((objective: string, objIndex: number) => (
                        <li key={objIndex}>{objective}</li>
                      ))}
                    </ul>
                  </div>
                  
                  {activity.resources && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Resources Needed:</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.resources.map((resource: string, resIndex: number) => (
                          <Badge key={resIndex} variant="outline">
                            {resource}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Printable Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Shape Decomposition Templates</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Mandala Drawing Guides</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Cultural Symbol Worksheets</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Assessment Rubrics</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Digital Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">GeoGebra Integration</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Interactive geometry construction tools for advanced shape manipulation
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900">Virtual Museum Tours</h4>
                <p className="text-sm text-green-700 mt-1">
                  Explore geometric patterns in cultural artifacts from world museums
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ActivityPanel;
