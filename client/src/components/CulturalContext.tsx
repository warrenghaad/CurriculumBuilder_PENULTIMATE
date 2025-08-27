import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { MapPin, Calendar, Palette, Zap } from "lucide-react";

const CulturalContext: React.FC = () => {
  const { selectedCivilization, currentGrade } = useCurriculum();

  if (!selectedCivilization) {
    return (
      <div className="text-center py-8 text-gray-500">
        <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Select a civilization from the timeline to explore its cultural context.</p>
      </div>
    );
  }

  const getGradeAppropriateContent = () => {
    const baseContent = {
      symbols: selectedCivilization.mythologicalShapes || [],
      patterns: selectedCivilization.patterns || [],
      architecture: selectedCivilization.architecture || [],
    };

    // Simplify content for lower grades
    switch (currentGrade) {
      case "K-1":
        return {
          ...baseContent,
          symbols: baseContent.symbols.slice(0, 2),
          patterns: baseContent.patterns.slice(0, 2),
          architecture: baseContent.architecture.slice(0, 1),
        };
      case "2-3":
        return {
          ...baseContent,
          symbols: baseContent.symbols.slice(0, 3),
          patterns: baseContent.patterns.slice(0, 3),
          architecture: baseContent.architecture.slice(0, 2),
        };
      default:
        return baseContent;
    }
  };

  const content = getGradeAppropriateContent();

  return (
    <div className="space-y-4">
      {/* Civilization Header */}
      <div className="text-center pb-2">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {selectedCivilization.name}
        </h3>
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{selectedCivilization.period}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{selectedCivilization.location}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Cultural Description */}
      <Card>
        <CardContent className="pt-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            {selectedCivilization.description}
          </p>
        </CardContent>
      </Card>

      {/* Mythological Symbols */}
      {content.symbols.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-base">
              <Zap className="h-4 w-4 text-purple-600" />
              <span>Sacred Symbols</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {content.symbols.map((symbol, index) => (
              <div key={index} className="p-2 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-medium text-sm text-gray-800">
                      {symbol.name}
                    </h5>
                    <p className="text-xs text-gray-600 mt-1">
                      {symbol.meaning}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {symbol.shapes?.join(", ") || "Symbol"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Geometric Patterns */}
      {content.patterns.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-base">
              <Palette className="h-4 w-4 text-blue-600" />
              <span>Geometric Patterns</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {content.patterns.map((pattern, index) => (
              <div key={index} className="p-2 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-medium text-sm text-gray-800">
                      {pattern.name}
                    </h5>
                    <p className="text-xs text-gray-600 mt-1">
                      {pattern.description}
                    </p>
                  </div>
                  <Badge 
                    variant="outline" 
                    className="text-xs"
                    style={{ backgroundColor: pattern.color || '#f3f4f6' }}
                  >
                    {pattern.type}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Geometric Contributions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Key Contributions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {selectedCivilization.geometricContributions.map((contribution, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-700">{contribution}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Famous Examples */}
      {selectedCivilization.examples && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Famous Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {selectedCivilization.examples.map((example, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {example}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CulturalContext;
