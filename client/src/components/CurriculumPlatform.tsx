import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import GradeSelector from "./GradeSelector";
import GeometricViewer from "./GeometricViewer";
import HistoricalTimeline from "./HistoricalTimeline";
import CulturalContext from "./CulturalContext";
import ActivityPanel from "./ActivityPanel";
import ProgressTracker from "./ProgressTracker";
import TeacherResources from "./TeacherResources";
import SimpleMaterialExplorer from "./SimpleMaterialExplorer";
import ArcExplorer from "./ArcExplorer";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BookOpen, Users, Target, Settings, Archive, TreePine } from "lucide-react";

const CurriculumPlatform: React.FC = () => {
  const { 
    currentGrade, 
    selectedCivilization, 
    currentActivity,
    showTeacherMode,
    toggleTeacherMode 
  } = useCurriculum();

  const [activeTab, setActiveTab] = useState("learn");

  // WebGL capability check
  const isWebGLAvailable = () => {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && canvas.getContext('webgl'));
    } catch (e) {
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-y-auto">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-4xl animate-pulse">🏛️</div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  GeometricEvo
                </h1>
                <p className="text-indigo-100 text-sm">
                  Discover geometry through ancient civilizations
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant={showTeacherMode ? "secondary" : "outline"}
                onClick={toggleTeacherMode}
                className="flex items-center space-x-2 bg-white/20 border-white/30 text-white hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
              >
                <Users className="h-4 w-4" />
                <span>{showTeacherMode ? "Teacher Mode" : "Student Mode"}</span>
              </Button>
              <div className="transform transition-all duration-200 hover:scale-105">
                <GradeSelector />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-6 bg-gradient-to-r from-indigo-100 to-purple-100 p-2 rounded-xl shadow-lg backdrop-blur-sm">
            <TabsTrigger 
              value="learn" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <BookOpen className="h-4 w-4" />
              <span className="font-medium">Learn</span>
            </TabsTrigger>
            <TabsTrigger 
              value="objects" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <Archive className="h-4 w-4" />
              <span className="font-medium">Objects</span>
            </TabsTrigger>
            <TabsTrigger 
              value="explore" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <Target className="h-4 w-4" />
              <span className="font-medium">Explore</span>
            </TabsTrigger>
            <TabsTrigger 
              value="practice" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500 data-[state=active]:to-pink-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <Users className="h-4 w-4" />
              <span className="font-medium">Practice</span>
            </TabsTrigger>
            <TabsTrigger 
              value="progress" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <Settings className="h-4 w-4" />
              <span className="font-medium">Progress</span>
            </TabsTrigger>
            <TabsTrigger 
              value="patterns" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105 rounded-lg"
            >
              <TreePine className="h-4 w-4" />
              <span className="font-medium">Tree of Patterns</span>
            </TabsTrigger>
          </TabsList>

          {/* Learn Tab - Main educational content */}
          <TabsContent value="learn" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Historical Timeline */}
              <Card className="lg:col-span-2 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <span className="text-xl">⏳</span>
                    <span>Historical Evolution of Geometry</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <HistoricalTimeline />
                </CardContent>
              </Card>

              {/* Cultural Context */}
              <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <span className="text-xl">🌍</span>
                    <span>Cultural Context</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <CulturalContext />
                </CardContent>
              </Card>
            </div>

            {/* 3D Viewer */}
            <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-xl">🎮</span>
                  <span>Interactive Geometric Shapes</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="h-96 p-6">
                {isWebGLAvailable() && activeTab === 'learn' ? (
                  <Suspense fallback={
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading 3D viewer...</p>
                      </div>
                    </div>
                  }>
                    <Canvas
                      camera={{ position: [0, 0, 8], fov: 60 }}
                      className="w-full h-full rounded-lg"
                      dpr={[1, 1.5]}
                      gl={{
                        antialias: true,
                        powerPreference: 'high-performance',
                        failIfMajorPerformanceCaveat: false,
                        preserveDrawingBuffer: false
                      }}
                    >
                      <color attach="background" args={["#f8fafc"]} />
                      <ambientLight intensity={0.6} />
                      <directionalLight position={[10, 10, 5]} intensity={0.8} />
                      <GeometricViewer />
                      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                    </Canvas>
                  </Suspense>
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
                    <div className="text-center">
                      <div className="text-4xl mb-4">📐</div>
                      <p className="text-gray-600 font-medium">3D Geometry Viewer</p>
                      <p className="text-gray-500 text-sm">
                        {!isWebGLAvailable() ? 'WebGL not available on this device' : 'Switch to Learn tab to view 3D shapes'}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Objects Tab - Material Object Explorer */}
          <TabsContent value="objects" className="space-y-6">
            <SimpleMaterialExplorer />
          </TabsContent>

          {/* Explore Tab - Interactive exploration */}
          <TabsContent value="explore" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shape Manipulation Lab</CardTitle>
              </CardHeader>
              <CardContent className="h-96">
                {isWebGLAvailable() && activeTab === 'explore' ? (
                  <Suspense fallback={
                    <div className="flex items-center justify-center h-full">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                  }>
                    <Canvas 
                      camera={{ position: [0, 0, 8], fov: 60 }}
                      dpr={[1, 1.5]}
                      gl={{
                        antialias: true,
                        powerPreference: 'high-performance',
                        failIfMajorPerformanceCaveat: false,
                        preserveDrawingBuffer: false
                      }}
                    >
                      <color attach="background" args={["#1a1a2e"]} />
                      <ambientLight intensity={0.4} />
                      <pointLight position={[10, 10, 10]} />
                      <GeometricViewer interactive={true} />
                      <OrbitControls />
                    </Canvas>
                  </Suspense>
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-800 rounded-lg">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-4">🔧</div>
                      <p className="font-medium">Interactive Shape Lab</p>
                      <p className="text-gray-400 text-sm">
                        {!isWebGLAvailable() ? 'WebGL not available on this device' : 'Switch to Explore tab to manipulate 3D shapes'}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Practice Tab - Activities and exercises */}
          <TabsContent value="practice" className="space-y-6">
            <ActivityPanel />
          </TabsContent>

          {/* Progress Tab - Tracking and teacher resources */}
          <TabsContent value="progress" className="space-y-6">
            {showTeacherMode ? <TeacherResources /> : <ProgressTracker />}
          </TabsContent>

          {/* Tree of Patterns Tab - Enhanced mythology and narrative arc exploration */}
          <TabsContent value="patterns" className="space-y-6">
            <ArcExplorer />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CurriculumPlatform;
