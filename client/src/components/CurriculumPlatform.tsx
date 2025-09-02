import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import GradeSelector from "./GradeSelector";
import GeometricViewer from "./GeometricViewer";
import HistoricalTimeline from "./HistoricalTimeline";
import CulturalContext from "./CulturalContext";
import ActivityPanel from "./ActivityPanel";
import ProgressTracker from "./ProgressTracker";
import TeacherResources from "./TeacherResources";
import MaterialObjectExplorer from "./MaterialObjectExplorer";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BookOpen, Users, Target, Settings, Archive } from "lucide-react";

const CurriculumPlatform: React.FC = () => {
  const { 
    currentGrade, 
    selectedCivilization, 
    currentActivity,
    showTeacherMode,
    toggleTeacherMode 
  } = useCurriculum();

  const [activeTab, setActiveTab] = useState("learn");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Geometric Evolution Curriculum
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant={showTeacherMode ? "default" : "outline"}
                onClick={toggleTeacherMode}
                className="flex items-center space-x-2"
              >
                <Users className="h-4 w-4" />
                <span>{showTeacherMode ? "Teacher Mode" : "Student Mode"}</span>
              </Button>
              <GradeSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="learn" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Learn</span>
            </TabsTrigger>
            <TabsTrigger value="objects" className="flex items-center space-x-2">
              <Archive className="h-4 w-4" />
              <span>Objects</span>
            </TabsTrigger>
            <TabsTrigger value="explore" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Explore</span>
            </TabsTrigger>
            <TabsTrigger value="practice" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Practice</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Progress</span>
            </TabsTrigger>
          </TabsList>

          {/* Learn Tab - Main educational content */}
          <TabsContent value="learn" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Historical Timeline */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Historical Evolution of Geometry</CardTitle>
                </CardHeader>
                <CardContent>
                  <HistoricalTimeline />
                </CardContent>
              </Card>

              {/* Cultural Context */}
              <Card>
                <CardHeader>
                  <CardTitle>Cultural Context</CardTitle>
                </CardHeader>
                <CardContent>
                  <CulturalContext />
                </CardContent>
              </Card>
            </div>

            {/* 3D Viewer */}
            <Card>
              <CardHeader>
                <CardTitle>Interactive Geometric Shapes</CardTitle>
              </CardHeader>
              <CardContent className="h-96">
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
                  >
                    <color attach="background" args={["#f8fafc"]} />
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[10, 10, 5]} intensity={0.8} />
                    <GeometricViewer />
                    <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                    <Environment preset="studio" />
                  </Canvas>
                </Suspense>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Objects Tab - Material Object Explorer */}
          <TabsContent value="objects" className="space-y-6">
            <MaterialObjectExplorer />
          </TabsContent>

          {/* Explore Tab - Interactive exploration */}
          <TabsContent value="explore" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shape Manipulation Lab</CardTitle>
              </CardHeader>
              <CardContent className="h-96">
                <Suspense fallback={
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                  </div>
                }>
                  <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                    <color attach="background" args={["#1a1a2e"]} />
                    <ambientLight intensity={0.4} />
                    <pointLight position={[10, 10, 10]} />
                    <GeometricViewer interactive={true} />
                    <OrbitControls />
                  </Canvas>
                </Suspense>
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
        </Tabs>
      </div>
    </div>
  );
};

export default CurriculumPlatform;
