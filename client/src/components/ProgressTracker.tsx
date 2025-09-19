import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { Trophy, Target, BookOpen, Star, Calendar, TrendingUp, Activity, Award } from "lucide-react";
import { curriculumData } from "../data/curriculumData";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Skeleton } from "./ui/skeleton";

const ProgressTracker: React.FC = () => {
  const { currentGrade, completedActivities, selectedCivilization } = useCurriculum();
  const [userId] = useState(1); // Mock user ID for now
  
  // Fetch student progress from API
  const { data: studentProgress, isLoading: progressLoading } = useQuery({
    queryKey: ['studentProgress', userId],
    queryFn: async () => {
      const response = await api.get(`/api/progress/${userId}`);
      return response.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Fetch badges earned
  const { data: badges, isLoading: badgesLoading } = useQuery({
    queryKey: ['badges', userId],
    queryFn: async () => {
      const response = await api.get(`/api/badges/${userId}`);
      return response.data;
    },
  });

  // Track learning interaction
  useEffect(() => {
    const trackInteraction = async () => {
      try {
        await api.post('/api/trajectory/track', {
          userId,
          interactionType: 'progress_view',
          interactionTarget: 'progress_tracker',
          interactionContext: { grade: currentGrade },
        });
      } catch (error) {
        console.error('Error tracking interaction:', error);
      }
    };
    trackInteraction();
  }, [userId, currentGrade]);
  
  const gradeData = curriculumData[currentGrade as keyof typeof curriculumData];
  const totalActivities = gradeData?.activities?.length || 0;
  const completedCount = completedActivities.length;
  const progressPercentage = totalActivities > 0 ? (completedCount / totalActivities) * 100 : 0;

  const getAchievementLevel = () => {
    if (progressPercentage >= 90) return { level: "Expert", color: "text-purple-600", icon: Trophy };
    if (progressPercentage >= 70) return { level: "Advanced", color: "text-blue-600", icon: Star };
    if (progressPercentage >= 50) return { level: "Intermediate", color: "text-green-600", icon: Target };
    if (progressPercentage >= 25) return { level: "Beginner", color: "text-yellow-600", icon: BookOpen };
    return { level: "Getting Started", color: "text-gray-600", icon: BookOpen };
  };

  const achievement = getAchievementLevel();
  const AchievementIcon = achievement.icon;

  const getGradeStats = () => {
    const stats = {
      shapesExplored: 0,
      civilizationsStudied: 0,
      conceptsMastered: 0,
    };

    // Calculate based on completed activities
    completedActivities.forEach(activityId => {
      const activity = gradeData?.activities.find(a => a.id === activityId);
      if (activity) {
        stats.shapesExplored += activity.learningObjectives.length;
        stats.conceptsMastered += 1;
      }
    });

    stats.civilizationsStudied = selectedCivilization ? 1 : 0;

    return stats;
  };

  const stats = getGradeStats();

  const upcomingMilestones = [
    { name: "Complete all basic shapes", progress: Math.min(100, (completedCount / Math.max(1, totalActivities * 0.3)) * 100) },
    { name: "Explore 3 civilizations", progress: Math.min(100, (stats.civilizationsStudied / 3) * 100) },
    { name: "Master cultural contexts", progress: Math.min(100, (stats.conceptsMastered / Math.max(1, totalActivities * 0.6)) * 100) },
    { name: "Complete grade level", progress: progressPercentage },
  ];

  if (progressLoading || badgesLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Learning Progress</h2>
        <p className="text-gray-600">Track your journey through geometric evolution</p>
        {studentProgress && (
          <div className="flex items-center justify-center space-x-4 mt-4">
            <Badge variant="outline" className="text-sm">
              <Activity className="h-3 w-3 mr-1" />
              Level {studentProgress.currentLevel || 1}
            </Badge>
            <Badge variant="outline" className="text-sm">
              <Star className="h-3 w-3 mr-1" />
              {studentProgress.totalXp || 0} XP
            </Badge>
            <Badge variant="outline" className="text-sm">
              <Award className="h-3 w-3 mr-1" />
              {badges?.length || 0} Badges
            </Badge>
          </div>
        )}
      </div>

      {/* Main Progress Card */}
      <Card className="border-2 border-indigo-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <AchievementIcon className={`h-6 w-6 ${achievement.color}`} />
              <span>Grade {currentGrade} Progress</span>
            </CardTitle>
            <Badge className={achievement.color.replace('text-', 'bg-').replace('-600', '-100 ') + achievement.color}>
              {achievement.level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm text-gray-600">{completedCount} of {totalActivities} activities</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-xs text-gray-500 mt-1">
              {progressPercentage.toFixed(0)}% complete
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.shapesExplored}</div>
              <div className="text-xs text-gray-600">Concepts Learned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.civilizationsStudied}</div>
              <div className="text-xs text-gray-600">Cultures Explored</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.conceptsMastered}</div>
              <div className="text-xs text-gray-600">Activities Done</div>
            </div>
          </div>

          {/* Era Progress */}
          {studentProgress?.eraProgressPercentage && Object.keys(studentProgress.eraProgressPercentage).length > 0 && (
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Era Progress</h4>
              <div className="space-y-2">
                {Object.entries(studentProgress.eraProgressPercentage).map(([era, progress]: [string, any]) => (
                  <div key={era} className="flex items-center space-x-3">
                    <span className="text-xs font-medium w-24 capitalize">
                      {era.replace('_', ' ')}
                    </span>
                    <Progress value={progress || 0} className="h-2 flex-1" />
                    <span className="text-xs text-gray-500 w-10">{progress || 0}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Streak Indicator */}
          {studentProgress?.streakDays > 0 && (
            <div className="pt-4 border-t text-center">
              <div className="flex items-center justify-center space-x-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium">
                  {studentProgress.streakDays} Day Learning Streak! 🔥
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5" />
            <span>Learning Milestones</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingMilestones.map((milestone, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{milestone.name}</span>
                <span className="text-xs text-gray-500">{milestone.progress.toFixed(0)}%</span>
              </div>
              <Progress 
                value={milestone.progress} 
                className="h-2"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {completedActivities.length > 0 ? (
            <div className="space-y-3">
              {completedActivities.slice(-5).reverse().map((activityId, index) => {
                const activity = gradeData?.activities.find(a => a.id === activityId);
                return activity ? (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-xs text-gray-600">Completed recently</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Done
                    </Badge>
                  </div>
                ) : null;
              })}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No activities completed yet</p>
              <p className="text-xs">Start your first activity to see progress here!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Badges */}
      {badges && badges.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Recent Badges</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {badges.slice(0, 5).map((badge: any, index: number) => (
                <Badge
                  key={index}
                  variant={badge.rarity === 'legendary' ? 'default' : 'outline'}
                  className={`
                    ${badge.rarity === 'legendary' ? 'bg-purple-500' : ''}
                    ${badge.rarity === 'epic' ? 'bg-blue-500 text-white' : ''}
                    ${badge.rarity === 'rare' ? 'bg-green-500 text-white' : ''}
                  `}
                >
                  {badge.badgeName}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Next Steps</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {progressPercentage < 100 && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-1">Continue Learning</h4>
                <p className="text-sm text-blue-800">
                  Complete the remaining {totalActivities - completedCount} activities in Grade {currentGrade}
                </p>
              </div>
            )}
            
            {progressPercentage >= 100 && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-medium text-green-900 mb-1">Grade Completed! 🎉</h4>
                <p className="text-sm text-green-800">
                  Great job! You've mastered all concepts for Grade {currentGrade}. Ready for the next level?
                </p>
              </div>
            )}

            {!selectedCivilization && (
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-yellow-900 mb-1">Explore Cultures</h4>
                <p className="text-sm text-yellow-800">
                  Select a civilization from the timeline to learn about cultural geometric traditions
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressTracker;
