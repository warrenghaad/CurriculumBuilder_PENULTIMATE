import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Skeleton } from "./ui/skeleton";
import { 
  BarChart3,
  TrendingUp,
  Clock,
  Activity,
  Target,
  Award,
  BookOpen,
  Brain,
  Sparkles,
  Calendar,
  Users,
  ChevronUp,
  ChevronDown
} from "lucide-react";

interface Analytics {
  userId: number;
  progress: {
    totalXp: number;
    currentLevel: number;
    overallMastery: number;
    erasCompleted: string[];
    currentEraId: string;
    eraProgressPercentage: { [key: string]: number };
    totalTimeSpent: number;
    lastActiveAt: string;
    streakDays: number;
  };
  badges: {
    total: number;
    byCategory: { [key: string]: number };
    recent: any[];
  };
  assessments: {
    total: number;
    averageScore: number;
    byType: {
      [key: string]: {
        count: number;
        totalScore: number;
      };
    };
  };
  skills: {
    total: number;
    byCategory: { [key: string]: any[] };
    averageMastery: number;
  };
  engagement: {
    totalInteractions: number;
    engagementLevels: { [key: string]: number };
    recentActivity: number;
  };
  lastUpdated: string;
}

const LearningAnalytics: React.FC = () => {
  const [userId] = useState(1); // Mock user ID
  const [timeRange, setTimeRange] = useState("week"); // week, month, all

  // Fetch analytics data
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['analytics', userId],
    queryFn: async () => {
      const response = await api.get(`/api/analytics/${userId}`);
      return response.data as Analytics;
    },
    refetchInterval: 60000, // Refetch every minute
  });

  // Format time
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  // Get trend indicator
  const getTrendIndicator = (current: number, previous: number = 0) => {
    if (current > previous) {
      return <ChevronUp className="h-4 w-4 text-green-600" />;
    } else if (current < previous) {
      return <ChevronDown className="h-4 w-4 text-red-600" />;
    }
    return null;
  };

  // Calculate engagement score
  const getEngagementScore = () => {
    if (!analytics?.engagement) return 0;
    const { engagementLevels } = analytics.engagement;
    const total = Object.values(engagementLevels).reduce((sum, val) => sum + val, 0);
    if (total === 0) return 0;
    
    const weightedScore = 
      (engagementLevels.high || 0) * 100 +
      (engagementLevels.medium || 0) * 60 +
      (engagementLevels.low || 0) * 30;
    
    return Math.round(weightedScore / total);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!analytics) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-600">No Analytics Data</h3>
          <p className="text-sm text-gray-500">Start learning to see your analytics</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Learning Analytics Dashboard</h2>
        <p className="text-gray-600">Track your progress and performance insights</p>
        <p className="text-xs text-gray-500 mt-1">
          Last updated: {new Date(analytics.lastUpdated).toLocaleString()}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center space-x-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <span>Level</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.progress.currentLevel}</div>
            <p className="text-xs text-gray-500">{analytics.progress.totalXp} XP earned</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center space-x-2">
              <Brain className="h-4 w-4 text-purple-600" />
              <span>Mastery</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(analytics.skills.averageMastery * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-gray-500">{analytics.skills.total} skills tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center space-x-2">
              <Award className="h-4 w-4 text-yellow-600" />
              <span>Badges</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.badges.total}</div>
            <p className="text-xs text-gray-500">
              {analytics.badges.recent.length > 0 ? `+${analytics.badges.recent.length} recent` : 'Collected'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-orange-600" />
              <span>Streak</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.progress.streakDays} {analytics.progress.streakDays > 0 ? '🔥' : ''}
            </div>
            <p className="text-xs text-gray-500">days</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Era Progress</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(analytics.progress.eraProgressPercentage).map(([era, progress]) => (
              <div key={era}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium capitalize">
                    {era.replace(/_/g, ' ')}
                  </span>
                  <div className="flex items-center space-x-2">
                    {analytics.progress.erasCompleted.includes(era) && (
                      <Badge className="text-xs bg-green-100 text-green-800">Complete</Badge>
                    )}
                    <span className="text-sm text-gray-500">{progress}%</span>
                  </div>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Time Invested</span>
              <span className="text-sm font-bold text-blue-600">
                {formatTime(analytics.progress.totalTimeSpent)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assessment Performance */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Assessment Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {analytics.assessments.averageScore.toFixed(0)}%
                </div>
                <p className="text-sm text-gray-500">Average Score</p>
              </div>
              
              <div className="space-y-2">
                {Object.entries(analytics.assessments.byType).map(([type, data]: [string, any]) => {
                  const avgScore = data.count > 0 ? (data.totalScore / data.count).toFixed(0) : 0;
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-xs capitalize">{type.replace(/_/g, ' ')}</span>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {data.count} taken
                        </Badge>
                        <span className="text-xs font-medium">{avgScore}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>Engagement Insights</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {getEngagementScore()}%
                </div>
                <p className="text-sm text-gray-500">Engagement Score</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Total Interactions</span>
                  <span className="text-xs font-medium">
                    {analytics.engagement.totalInteractions}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">Recent Activity</span>
                  <span className="text-xs font-medium">
                    {analytics.engagement.recentActivity} interactions
                  </span>
                </div>
                
                {/* Engagement Level Distribution */}
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium mb-2">Engagement Levels</p>
                  <div className="flex space-x-2">
                    {Object.entries(analytics.engagement.engagementLevels).map(([level, count]) => (
                      <div key={level} className="flex-1 text-center">
                        <div className={`h-20 rounded ${
                          level === 'high' ? 'bg-green-200' :
                          level === 'medium' ? 'bg-yellow-200' :
                          'bg-gray-200'
                        }`} style={{ height: `${(count / Math.max(...Object.values(analytics.engagement.engagementLevels))) * 80}px` }} />
                        <p className="text-xs mt-1 capitalize">{level}</p>
                        <p className="text-xs font-medium">{count}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5" />
            <span>Skills by Category</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(analytics.skills.byCategory).map(([category, skills]: [string, any]) => (
              <div key={category} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold text-indigo-600">{skills.length}</div>
                <p className="text-xs text-gray-600 capitalize">{category.replace(/_/g, ' ')}</p>
                <div className="mt-2">
                  <Progress 
                    value={skills.reduce((sum: number, s: any) => sum + (s.masteryLevel || 0), 0) / Math.max(skills.length, 1) * 100} 
                    className="h-1"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Recommendations */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>Personalized Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics.skills.averageMastery < 0.5 && (
              <div className="p-3 bg-white rounded-lg border border-blue-200">
                <h4 className="font-medium text-sm mb-1">Focus on Fundamentals</h4>
                <p className="text-xs text-gray-600">
                  Strengthen your foundation by practicing basic geometric concepts more frequently.
                </p>
              </div>
            )}
            
            {analytics.assessments.averageScore < 70 && (
              <div className="p-3 bg-white rounded-lg border border-yellow-200">
                <h4 className="font-medium text-sm mb-1">Review and Retry</h4>
                <p className="text-xs text-gray-600">
                  Consider retaking assessments where you scored below 70% to improve understanding.
                </p>
              </div>
            )}
            
            {analytics.progress.streakDays < 3 && (
              <div className="p-3 bg-white rounded-lg border border-orange-200">
                <h4 className="font-medium text-sm mb-1">Build Consistency</h4>
                <p className="text-xs text-gray-600">
                  Try to practice daily to build a learning streak and retain knowledge better.
                </p>
              </div>
            )}
            
            {analytics.badges.total > 5 && (
              <div className="p-3 bg-white rounded-lg border border-green-200">
                <h4 className="font-medium text-sm mb-1">Great Progress!</h4>
                <p className="text-xs text-gray-600">
                  You're collecting badges nicely! Keep exploring new challenges to earn rare badges.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningAnalytics;