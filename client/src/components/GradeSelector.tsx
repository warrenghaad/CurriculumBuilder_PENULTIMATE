import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { Badge } from "./ui/badge";

const GradeSelector: React.FC = () => {
  const { currentGrade, setCurrentGrade, gradeData } = useCurriculum();

  const gradeOptions = [
    { value: "K-1", label: "Kindergarten - Grade 1", color: "bg-green-100 text-green-800" },
    { value: "2-3", label: "Grades 2-3", color: "bg-blue-100 text-blue-800" },
    { value: "4-5", label: "Grades 4-5", color: "bg-purple-100 text-purple-800" },
    { value: "6-8", label: "Grades 6-8", color: "bg-orange-100 text-orange-800" },
  ];

  const selectedGrade = gradeOptions.find(grade => grade.value === currentGrade);

  return (
    <div className="flex items-center space-x-3">
      <Select value={currentGrade} onValueChange={setCurrentGrade}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select grade level" />
        </SelectTrigger>
        <SelectContent>
          {gradeOptions.map((grade) => (
            <SelectItem key={grade.value} value={grade.value}>
              <div className="flex items-center space-x-2">
                <Badge className={`${grade.color} px-2 py-1 text-xs`}>
                  {grade.value}
                </Badge>
                <span>{grade.label}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {selectedGrade && (
        <Badge className={`${selectedGrade.color} px-3 py-1`}>
          {currentGrade}
        </Badge>
      )}
    </div>
  );
};

export default GradeSelector;
