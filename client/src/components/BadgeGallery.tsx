import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { Skeleton } from "./ui/skeleton";
import { 
  Award, 
  Lock, 
  Unlock,
  Star,
  Trophy,
  Target,
  Sparkles,
  Shield,
  Crown,
  Gem,
  Zap,
  Mountain,
  Compass,
  Eye,
  Puzzle,
  Shapes
} from "lucide-react";

interface BadgeData {
  id: number;
  badgeName: string;
  badgeId: string;
  badgeCategory: string;
  description: string;
  iconUrl?: string;
  rarity: string;
  criteriaType: string;
  criteriaDetails: any;
  eraId?: string;
  spatialComplexityLevel?: number;
  earnedAt: string;
  displayOrder: number;
}

// Define all possible badges from the curriculum
const allBadges = [
  // Era Badges
  { id: "boundary_tamer", name: "Boundary Tamer", category: "era", icon: Shield, rarity: "common", era: "prehistory", description: "Master basic pattern recognition and boundaries" },
  { id: "symmetry_seer", name: "Symmetry Seer", category: "era", icon: Eye, rarity: "common", era: "prehistory", description: "Discover bilateral and rotational symmetry" },
  { id: "pattern_prophet", name: "Pattern Prophet", category: "era", icon: Sparkles, rarity: "rare", era: "mesopotamia", description: "Predict and extend complex patterns" },
  { id: "ratio_ruler", name: "Ratio Ruler", category: "era", icon: Crown, rarity: "rare", era: "ancient_egypt", description: "Master proportions and the golden ratio" },
  { id: "tessellation_titan", name: "Tessellation Titan", category: "era", icon: Shapes, rarity: "epic", era: "islamic_golden_age", description: "Create infinite tessellation patterns" },
  
  // Skill Badges
  { id: "shape_shifter", name: "Shape Shifter", category: "skill", icon: Puzzle, rarity: "common", description: "Transform shapes across dimensions" },
  { id: "angle_architect", name: "Angle Architect", category: "skill", icon: Compass, rarity: "common", description: "Master angle relationships" },
  { id: "proportion_pioneer", name: "Proportion Pioneer", category: "skill", icon: Mountain, rarity: "rare", description: "Apply proportional reasoning" },
  { id: "transformation_wizard", name: "Transformation Wizard", category: "skill", icon: Zap, rarity: "epic", description: "Master all geometric transformations" },
  
  // Achievement Badges
  { id: "quick_learner", name: "Quick Learner", category: "achievement", icon: Zap, rarity: "common", description: "Complete 5 activities in one session" },
  { id: "persistent_scholar", name: "Persistent Scholar", category: "achievement", icon: Trophy, rarity: "rare", description: "Maintain a 7-day learning streak" },
  { id: "master_explorer", name: "Master Explorer", category: "achievement", icon: Star, rarity: "epic", description: "Complete all activities in an era" },
  { id: "geometric_sage", name: "Geometric Sage", category: "mastery", icon: Gem, rarity: "legendary", description: "Achieve 90%+ mastery across all skills" },
];

const BadgeGallery: React.FC = () => {
  const [userId] = useState(1); // Mock user ID
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch earned badges
  const { data: earnedBadges, isLoading } = useQuery({
    queryKey: ['badges', userId],
    queryFn: async () => {
      const response = await api.get(`/api/badges/${userId}`);
      return response.data as BadgeData[];
    },
  });

  // Create a set of earned badge IDs for quick lookup
  const earnedBadgeIds = new Set(earnedBadges?.map(b => b.badgeId) || []);

  // Get badge icon
  const getBadgeIcon = (badge: any, isEarned: boolean) => {
    const Icon = badge.icon || Award;
    const rarityColors = {
      common: isEarned ? "text-gray-600" : "text-gray-400",
      rare: isEarned ? "text-blue-600" : "text-blue-400",
      epic: isEarned ? "text-purple-600" : "text-purple-400",
      legendary: isEarned ? "text-yellow-600" : "text-yellow-400"
    };
    
    return <Icon className={`h-12 w-12 ${rarityColors[badge.rarity as keyof typeof rarityColors]}`} />;
  };

  // Get rarity color
  const getRarityColor = (rarity: string, isEarned: boolean) => {
    const colors = {
      common: isEarned ? "bg-gray-100 border-gray-300" : "bg-gray-50 border-gray-200 opacity-60",
      rare: isEarned ? "bg-blue-100 border-blue-300" : "bg-blue-50 border-blue-200 opacity-60",
      epic: isEarned ? "bg-purple-100 border-purple-300" : "bg-purple-50 border-purple-200 opacity-60",
      legendary: isEarned ? "bg-yellow-100 border-yellow-300 animate-pulse" : "bg-yellow-50 border-yellow-200 opacity-60"
    };
    return colors[rarity as keyof typeof colors] || colors.common;
  };

  // Filter badges by category
  const filteredBadges = selectedCategory === "all" 
    ? allBadges 
    : allBadges.filter(b => b.category === selectedCategory);

  // Categories for tabs
  const categories = [
    { id: "all", name: "All Badges", count: allBadges.length },
    { id: "era", name: "Era Badges", count: allBadges.filter(b => b.category === "era").length },
    { id: "skill", name: "Skill Badges", count: allBadges.filter(b => b.category === "skill").length },
    { id: "achievement", name: "Achievements", count: allBadges.filter(b => b.category === "achievement").length },
    { id: "mastery", name: "Mastery", count: allBadges.filter(b => b.category === "mastery").length },
  ];

  // Calculate stats
  const totalEarned = earnedBadges?.length || 0;
  const totalPossible = allBadges.length;
  const completionPercentage = (totalEarned / totalPossible) * 100;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Badge Gallery</h2>
        <p className="text-gray-600">Collect badges as you master geometric concepts</p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <Trophy className="h-5 w-5" />
              <span>Collection Progress</span>
            </span>
            <Badge variant="outline">
              {totalEarned}/{totalPossible} Badges
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Overall Completion</span>
              <span className="text-sm text-gray-500">{completionPercentage.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            
            {/* Rarity Breakdown */}
            <div className="grid grid-cols-4 gap-2 pt-3 border-t">
              {['common', 'rare', 'epic', 'legendary'].map(rarity => {
                const rarityBadges = allBadges.filter(b => b.rarity === rarity);
                const earnedRarity = earnedBadges?.filter(b => 
                  rarityBadges.some(rb => rb.id === b.badgeId)
                ).length || 0;
                
                return (
                  <div key={rarity} className="text-center">
                    <div className={`text-lg font-bold ${
                      rarity === 'legendary' ? 'text-yellow-600' :
                      rarity === 'epic' ? 'text-purple-600' :
                      rarity === 'rare' ? 'text-blue-600' :
                      'text-gray-600'
                    }`}>
                      {earnedRarity}/{rarityBadges.length}
                    </div>
                    <div className="text-xs text-gray-600 capitalize">{rarity}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Badge Tabs */}
      <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${Math.min(categories.length, 5)}, 1fr)` }}>
          {categories.map(cat => (
            <TabsTrigger key={cat.id} value={cat.id}>
              <span className="hidden sm:inline">{cat.name}</span>
              <span className="sm:hidden">{cat.name.split(' ')[0]}</span>
              <Badge variant="outline" className="ml-2 text-xs">
                {earnedBadges?.filter(b => 
                  cat.id === 'all' || allBadges.find(ab => ab.id === b.badgeId)?.category === cat.id
                ).length || 0}/{cat.count}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredBadges.map(badge => {
              const isEarned = earnedBadgeIds.has(badge.id);
              const earnedBadge = earnedBadges?.find(b => b.badgeId === badge.id);
              
              return (
                <Card 
                  key={badge.id}
                  className={`relative transition-all hover:shadow-lg ${getRarityColor(badge.rarity, isEarned)} border-2`}
                >
                  {!isEarned && (
                    <div className="absolute top-2 right-2">
                      <Lock className="h-4 w-4 text-gray-400" />
                    </div>
                  )}
                  {isEarned && (
                    <div className="absolute top-2 right-2">
                      <Unlock className="h-4 w-4 text-green-600" />
                    </div>
                  )}
                  
                  <CardContent className="pt-6 pb-4 text-center">
                    <div className="flex justify-center mb-3">
                      {getBadgeIcon(badge, isEarned)}
                    </div>
                    
                    <h3 className={`font-semibold text-sm mb-1 ${isEarned ? '' : 'text-gray-500'}`}>
                      {badge.name}
                    </h3>
                    
                    <Badge 
                      variant="outline" 
                      className={`text-xs mb-2 ${
                        badge.rarity === 'legendary' ? 'border-yellow-400 text-yellow-700' :
                        badge.rarity === 'epic' ? 'border-purple-400 text-purple-700' :
                        badge.rarity === 'rare' ? 'border-blue-400 text-blue-700' :
                        'border-gray-400 text-gray-700'
                      }`}
                    >
                      {badge.rarity}
                    </Badge>
                    
                    <p className={`text-xs ${isEarned ? 'text-gray-600' : 'text-gray-400'}`}>
                      {badge.description}
                    </p>
                    
                    {isEarned && earnedBadge && (
                      <p className="text-xs text-green-600 mt-2">
                        ✓ Earned {new Date(earnedBadge.earnedAt).toLocaleDateString()}
                      </p>
                    )}
                    
                    {!isEarned && (
                      <p className="text-xs text-gray-400 italic mt-2">
                        Locked
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Next Badge to Earn */}
      {totalEarned < totalPossible && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Next Badge Goal</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {getBadgeIcon(allBadges.find(b => !earnedBadgeIds.has(b.id)) || allBadges[0], false)}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">
                  {allBadges.find(b => !earnedBadgeIds.has(b.id))?.name || "Complete Collection"}
                </h4>
                <p className="text-sm text-gray-600">
                  {allBadges.find(b => !earnedBadgeIds.has(b.id))?.description || "Earn all badges to become a Geometric Master!"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BadgeGallery;