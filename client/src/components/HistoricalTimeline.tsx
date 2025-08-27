import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { civilizations } from "../data/civilizations";

const HistoricalTimeline: React.FC = () => {
  const { selectedCivilization, setSelectedCivilization, currentGrade } = useCurriculum();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter civilizations based on grade level complexity
  const getFilteredCivilizations = () => {
    const gradeComplexity = {
      "K-1": ["prehistoric", "ancient_egypt"],
      "2-3": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece"],
      "4-5": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece", "ancient_rome", "islamic"],
      "6-8": civilizations // All civilizations for advanced grades
    };
    
    const allowedCivs = gradeComplexity[currentGrade as keyof typeof gradeComplexity] || civilizations;
    
    if (Array.isArray(allowedCivs)) {
      return civilizations.filter(civ => allowedCivs.includes(civ.id));
    }
    return allowedCivs;
  };

  const filteredCivilizations = getFilteredCivilizations();
  const currentCiv = filteredCivilizations[currentIndex];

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
            <span>{currentCiv?.period}</span>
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
                className={`${currentCiv.color} text-white`}
              >
                {currentCiv.period}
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
              <h5 className="font-medium text-sm">Key Geometric Contributions:</h5>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {currentCiv.geometricContributions.map((contribution, index) => (
                  <li key={index}>{contribution}</li>
                ))}
              </ul>
            </div>

            {currentCiv.examples && (
              <div className="mt-3 space-y-1">
                <h5 className="font-medium text-sm">Famous Examples:</h5>
                <div className="flex flex-wrap gap-1">
                  {currentCiv.examples.map((example, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {example}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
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
