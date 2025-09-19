import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Skeleton } from "./ui/skeleton";
import { 
  Award, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  XCircle,
  BarChart3,
  Clock,
  Target,
  FileText,
  ChevronRight,
  Star
} from "lucide-react";

interface Assessment {
  id: number;
  assessmentType: string;
  title: string;
  description?: string;
  totalScore: number;
  maxScore: number;
  percentageScore: number;
  rubricScores: {
    structural_accuracy?: number;
    representational_flexibility?: number;
    procedural_fluency?: number;
    conceptual_understanding?: number;
    strategic_competence?: number;
    adaptive_reasoning?: number;
  };
  timeSpent?: number;
  attempts: number;
  feedback?: string;
  strengths?: string[];
  areasForImprovement?: string[];
  completedAt: string;
  lessonId?: number;
}

const AssessmentResults: React.FC = () => {
  const [userId] = useState(1); // Mock user ID
  const [selectedType, setSelectedType] = useState<string>("all");
  const [expandedAssessment, setExpandedAssessment] = useState<number | null>(null);

  // Fetch assessments
  const { data: assessments, isLoading } = useQuery({
    queryKey: ['assessments', userId, selectedType],
    queryFn: async () => {
      const url = selectedType === "all" 
        ? `/api/assessments/${userId}`
        : `/api/assessments/${userId}?type=${selectedType}`;
      const response = await api.get(url);
      return response.data as Assessment[];
    },
  });

  // Assessment types
  const assessmentTypes = [
    { id: "all", name: "All Assessments", icon: FileText },
    { id: "formative", name: "Formative", icon: TrendingUp },
    { id: "summative", name: "Summative", icon: Award },
    { id: "diagnostic", name: "Diagnostic", icon: BarChart3 },
    { id: "era_synthesis", name: "Era Synthesis", icon: Target },
  ];

  // Get score color
  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600 bg-green-100";
    if (percentage >= 80) return "text-blue-600 bg-blue-100";
    if (percentage >= 70) return "text-yellow-600 bg-yellow-100";
    if (percentage >= 60) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  // Get score icon
  const getScoreIcon = (percentage: number) => {
    if (percentage >= 90) return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (percentage >= 70) return <AlertCircle className="h-5 w-5 text-yellow-600" />;
    return <XCircle className="h-5 w-5 text-red-600" />;
  };

  // Format time
  const formatTime = (seconds?: number) => {
    if (!seconds) return "N/A";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  // Rubric dimension labels
  const rubricLabels: { [key: string]: string } = {
    structural_accuracy: "Structural Accuracy",
    representational_flexibility: "Representational Flexibility",
    procedural_fluency: "Procedural Fluency",
    conceptual_understanding: "Conceptual Understanding",
    strategic_competence: "Strategic Competence",
    adaptive_reasoning: "Adaptive Reasoning",
  };

  // Calculate average score
  const averageScore = assessments?.length 
    ? assessments.reduce((sum, a) => sum + a.percentageScore, 0) / assessments.length 
    : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-48 w-full" />
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Assessment Results</h2>
        <p className="text-gray-600">Review your assessment scores and feedback</p>
      </div>

      {/* Summary Stats */}
      {assessments && assessments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Performance Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{assessments.length}</div>
                <div className="text-xs text-gray-600">Total Assessments</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${averageScore >= 70 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {averageScore.toFixed(0)}%
                </div>
                <div className="text-xs text-gray-600">Average Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {assessments.filter(a => a.percentageScore >= 90).length}
                </div>
                <div className="text-xs text-gray-600">Excellent (90%+)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {assessments.reduce((sum, a) => sum + (a.timeSpent || 0), 0) / 60 | 0}m
                </div>
                <div className="text-xs text-gray-600">Total Time</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Type Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {assessmentTypes.map(type => {
              const Icon = type.icon;
              return (
                <Badge
                  key={type.id}
                  variant={selectedType === type.id ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedType(type.id)}
                >
                  <Icon className="h-3 w-3 mr-1" />
                  {type.name}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Assessment List */}
      {assessments && assessments.length > 0 ? (
        <div className="space-y-4">
          {assessments.map((assessment) => (
            <Card 
              key={assessment.id}
              className={`transition-all ${expandedAssessment === assessment.id ? 'ring-2 ring-indigo-500' : ''}`}
            >
              <CardHeader 
                className="cursor-pointer"
                onClick={() => setExpandedAssessment(
                  expandedAssessment === assessment.id ? null : assessment.id
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center space-x-2">
                      {getScoreIcon(assessment.percentageScore)}
                      <span>{assessment.title}</span>
                    </CardTitle>
                    <div className="flex items-center space-x-4 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {assessment.assessmentType.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(assessment.completedAt).toLocaleDateString()}
                      </span>
                      {assessment.timeSpent && (
                        <span className="text-xs text-gray-500 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatTime(assessment.timeSpent)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getScoreColor(assessment.percentageScore)}`}>
                      {assessment.percentageScore.toFixed(0)}%
                    </Badge>
                    <ChevronRight 
                      className={`h-5 w-5 text-gray-400 transition-transform ${
                        expandedAssessment === assessment.id ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </div>
              </CardHeader>

              {expandedAssessment === assessment.id && (
                <CardContent className="space-y-4">
                  {/* Score Details */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-600">Score</p>
                      <p className="font-semibold">{assessment.totalScore}/{assessment.maxScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Attempts</p>
                      <p className="font-semibold">{assessment.attempts}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Time Spent</p>
                      <p className="font-semibold">{formatTime(assessment.timeSpent)}</p>
                    </div>
                  </div>

                  {/* Rubric Scores */}
                  {assessment.rubricScores && Object.keys(assessment.rubricScores).length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-3">Rubric Dimensions</h4>
                      <div className="space-y-2">
                        {Object.entries(assessment.rubricScores).map(([key, value]) => (
                          <div key={key} className="flex items-center space-x-3">
                            <span className="text-xs font-medium w-40">
                              {rubricLabels[key] || key}
                            </span>
                            <Progress value={(value || 0) * 100} className="flex-1 h-2" />
                            <span className="text-xs text-gray-500 w-10">
                              {((value || 0) * 100).toFixed(0)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Feedback */}
                  {assessment.feedback && (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{assessment.feedback}</AlertDescription>
                    </Alert>
                  )}

                  {/* Strengths and Improvements */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {assessment.strengths && assessment.strengths.length > 0 && (
                      <div className="p-3 bg-green-50 rounded-lg">
                        <h4 className="font-semibold text-sm text-green-900 mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {assessment.strengths.map((strength, i) => (
                            <li key={i} className="text-xs text-green-800 flex items-start">
                              <Star className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {assessment.areasForImprovement && assessment.areasForImprovement.length > 0 && (
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <h4 className="font-semibold text-sm text-yellow-900 mb-2">Areas for Improvement</h4>
                        <ul className="space-y-1">
                          {assessment.areasForImprovement.map((area, i) => (
                            <li key={i} className="text-xs text-yellow-800 flex items-start">
                              <Target className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                              {area}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end space-x-2 pt-4 border-t">
                    <Button variant="outline" size="sm">
                      Review Lesson
                    </Button>
                    {assessment.percentageScore < 80 && (
                      <Button size="sm">
                        Retry Assessment
                      </Button>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Assessments Yet</h3>
            <p className="text-sm text-gray-500">
              Complete your first assessment to see results here
            </p>
            <Button className="mt-4">
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AssessmentResults;