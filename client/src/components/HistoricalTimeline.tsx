import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight, Calendar, MapPin, Loader2 } from "lucide-react";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { useCulturalPeriods } from "../lib/hooks/useApi";

const HistoricalTimeline: React.FC = () => {
  const { selectedCivilization, setSelectedCivilization, currentGrade } = useCurriculum();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Fetch cultural periods from API
  const { data: culturalPeriods = [], isLoading, error } = useCulturalPeriods();

  // Filter civilizations based on grade level complexity
  const getFilteredCivilizations = () => {
    const gradeComplexity = {
      "K-1": ["prehistory", "ancient_egypt"],
      "2-3": ["prehistory", "ancient_egypt", "mesopotamia", "ancient_greece"],
      "4-5": ["prehistory", "ancient_egypt", "mesopotamia", "ancient_greece", "ancient_rome", "islamic_golden_age"],
      "6-8": culturalPeriods.map(p => p.id) // All periods for advanced grades
    };
    
    const allowedPeriods = gradeComplexity[currentGrade as keyof typeof gradeComplexity] || culturalPeriods.map(p => p.id);
    
    return culturalPeriods.filter(period => allowedPeriods.includes(period.id));
  };

  const filteredCivilizations = getFilteredCivilizations();
  const currentCiv = filteredCivilizations[currentIndex];
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <span className="ml-2 text-gray-600">Loading historical timeline...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        <p>Error loading timeline data. Please try again.</p>
      </div>
    );
  }

  const nextCivilization = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredCivilizations.length);
  };

  const previousCivilization = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredCivilizations.length) % filteredCivilizations.length);
  };

  const selectCivilization = (civilization: any) => {
    setSelectedCivilization(civilization);
  };

  return (
    <div className="space-y-4">
      {/* Timeline Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={previousCivilization}
          disabled={filteredCivilizations.length <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        
        <div className="text-center">
          <h3 className="font-semibold text-lg">{currentCiv?.name}</h3>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>{currentCiv?.timeRange}</span>
            <MapPin className="h-4 w-4" />
            <span>{currentCiv?.location}</span>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={nextCivilization}
          disabled={filteredCivilizations.length <= 1}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Current Civilization Details */}
      {currentCiv && (
        <Card className={`border-2 ${selectedCivilization?.id === currentCiv.id ? 'border-indigo-500' : 'border-gray-200'} transition-colors`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <Badge 
                variant="secondary" 
                style={{ backgroundColor: currentCiv.colorPalette.primary, color: 'white' }}
              >
                {currentCiv.timeRange}
              </Badge>
              <Button
                variant={selectedCivilization?.id === currentCiv.id ? "default" : "outline"}
                size="sm"
                onClick={() => selectCivilization(currentCiv)}
              >
                {selectedCivilization?.id === currentCiv.id ? "Selected" : "Select"}
              </Button>
            </div>
            
            <h4 className="font-semibold mb-2">{currentCiv.name}</h4>
            <p className="text-sm text-gray-600 mb-3">{currentCiv.description}</p>
            
            <div className="space-y-2">
              <h5 className="font-medium text-sm">Visual Style:</h5>
              <p className="text-sm text-gray-600">{currentCiv.visualStyle}</p>
            </div>

            <div className="mt-3 space-y-2">
              <h5 className="font-medium text-sm">Cultural Aesthetic:</h5>
              <p className="text-sm text-gray-600">{currentCiv.culturalAesthetic}</p>
            </div>

            <div className="mt-3">
              <h5 className="font-medium text-sm">Spatial Complexity Range:</h5>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="outline" className="text-xs">
                  SC {currentCiv.spatialComplexityMin}
                </Badge>
                <span className="text-xs text-gray-400">→</span>
                <Badge variant="outline" className="text-xs">
                  SC {currentCiv.spatialComplexityMax}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timeline Overview */}
      <div className="flex space-x-2 overflow-x-auto py-2">
        {filteredCivilizations.map((civ, index) => (
          <Button
            key={civ.id}
            variant={index === currentIndex ? "default" : "outline"}
            size="sm"
            className="flex-shrink-0"
            onClick={() => setCurrentIndex(index)}
          >
            <span className="text-xs">{civ.name.split(' ')[0]}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default HistoricalTimeline;
