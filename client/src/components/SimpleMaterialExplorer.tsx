import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { useMaterialCulture } from "../lib/hooks/useApi";
import { 
  Search, 
  Eye, 
  Loader2,
  Calendar,
  MapPin,
  Zap
} from "lucide-react";

const SimpleMaterialExplorer: React.FC = () => {
  const { currentGrade, selectedCivilization } = useCurriculum();
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch material culture data from API
  const { 
    data: materialCultureData = [], 
    isLoading, 
    error 
  } = useMaterialCulture({
    periodId: selectedCivilization?.id
  });

  // Filter by search if needed
  const filteredObjects = materialCultureData.filter(obj => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      obj.name.toLowerCase().includes(query) ||
      obj.description.toLowerCase().includes(query) ||
      obj.type.toLowerCase().includes(query) ||
      obj.mathematicalConcepts.some(concept => concept.toLowerCase().includes(query))
    );
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <span className="ml-2 text-gray-600">Loading material objects...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-600">
        <p>Error loading material culture data. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center space-x-3">
            <span className="text-5xl animate-bounce">🏺</span>
            <span>Material Culture Explorer</span>
          </h2>
          <p className="text-amber-100 text-lg max-w-2xl mx-auto">
            Discover how ancient civilizations used geometric principles in their daily objects and sacred artifacts
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search artifacts and objects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Results Summary */}
      <div className="text-center">
        <Badge variant="secondary" className="px-3 py-1">
          {filteredObjects.length} objects found for Grade {currentGrade}
          {selectedCivilization && ` from ${selectedCivilization.name}`}
        </Badge>
      </div>

      {/* Objects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredObjects.map((object) => (
          <Card key={object.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50 border-2 hover:border-amber-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="text-3xl">
                  {object.type === 'cave_art' && '🎨'}
                  {object.type === 'counting_tool' && '📏'}
                  {object.type === 'narrative_art' && '📜'}
                  {object.type === 'architecture' && '🏛️'}
                  {object.type === 'artistic_method' && '✏️'}
                  {object.type === 'architectural_decoration' && '🔶'}
                  {object.type === 'identity_art' && '✋'}
                  {object.type === 'mythological_object' && '⚡'}
                  {!['cave_art', 'counting_tool', 'narrative_art', 'architecture', 'artistic_method', 'architectural_decoration', 'identity_art', 'mythological_object'].includes(object.type) && '🏺'}
                </div>
                <Badge 
                  variant="outline" 
                  className="text-xs bg-gray-100"
                >
                  {object.periodId.replace('_', ' ')}
                </Badge>
              </div>
              <CardTitle className="text-lg leading-tight">{object.name}</CardTitle>
              <p className="text-sm text-gray-600 capitalize">{object.type.replace('_', ' ')}</p>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-700">
                {object.description}
              </p>

              {/* Geometric Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-800 flex items-center space-x-1">
                  <Zap className="h-3 w-3" />
                  <span>Geometric Features</span>
                </h4>
                <div className="flex flex-wrap gap-1">
                  {object.geometricFeatures.slice(0, 3).map((feature, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {object.geometricFeatures.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{object.geometricFeatures.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Mathematical Concepts */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-800 flex items-center space-x-1">
                  <Eye className="h-3 w-3" />
                  <span>Math Concepts</span>
                </h4>
                <div className="flex flex-wrap gap-1">
                  {object.mathematicalConcepts.slice(0, 2).map((concept, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {concept}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Significance */}
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 text-xs mb-1">Significance</h4>
                <p className="text-blue-800 text-xs">
                  {object.significance}
                </p>
              </div>

              {/* Spatial Complexity */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Spatial Complexity:</span>
                <Badge variant="default" className="text-xs">
                  SC {object.spatialComplexity}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredObjects.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No objects found</h3>
          <p className="text-gray-500">
            {selectedCivilization 
              ? `No artifacts found for ${selectedCivilization.name}. Try selecting a different civilization.`
              : 'Select a civilization from the timeline to see its artifacts.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default SimpleMaterialExplorer;