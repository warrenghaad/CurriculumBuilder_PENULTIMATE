import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { civilizations, Civilization } from "../../data/civilizations";
import { curriculumData } from "../../data/curriculumData";

export type GradeLevel = "K-1" | "2-3" | "4-5" | "6-8";

interface CurriculumState {
  // Current state
  currentGrade: GradeLevel;
  selectedCivilization: Civilization | null;
  selectedShape: string | null;
  currentActivity: string | null;
  showTeacherMode: boolean;
  
  // Progress tracking
  completedActivities: string[];
  studentProgress: Record<string, number>;
  
  // Actions
  setCurrentGrade: (grade: GradeLevel) => void;
  setSelectedCivilization: (civilization: Civilization | null) => void;
  setSelectedShape: (shapeId: string | null) => void;
  setCurrentActivity: (activityId: string | null) => void;
  toggleTeacherMode: () => void;
  
  // Activity management
  completeActivity: (activityId: string) => void;
  isActivityCompleted: (activityId: string) => boolean;
  getActivityProgress: () => number;
  resetProgress: () => void;
  
  // Computed properties
  gradeData: any;
  availableCivilizations: Civilization[];
}

export const useCurriculum = create<CurriculumState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    currentGrade: "K-1",
    selectedCivilization: null,
    selectedShape: null,
    currentActivity: null,
    showTeacherMode: false,
    
    // Progress tracking
    completedActivities: [],
    studentProgress: {},
    
    // Actions
    setCurrentGrade: (grade: GradeLevel) => {
      set((state) => {
        const gradeData = curriculumData[grade];
        
        // Filter civilizations based on grade level
        const getFilteredCivilizations = () => {
          const gradeComplexity = {
            "K-1": ["prehistoric", "ancient_egypt"],
            "2-3": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece"],
            "4-5": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece", "ancient_rome", "islamic"],
            "6-8": civilizations.map(civ => civ.id) // All civilizations for advanced grades
          };
          
          const allowedCivs = gradeComplexity[grade] || [];
          return civilizations.filter(civ => allowedCivs.includes(civ.id));
        };

        return {
          currentGrade: grade,
          selectedCivilization: null, // Reset civilization when grade changes
          gradeData,
          availableCivilizations: getFilteredCivilizations(),
        };
      });
      
      console.log(`Grade changed to: ${grade}`);
    },

    setSelectedCivilization: (civilization: Civilization | null) => {
      set({ selectedCivilization: civilization });
      if (civilization) {
        console.log(`Selected civilization: ${civilization.name}`);
      }
    },

    setSelectedShape: (shapeId: string | null) => {
      set({ selectedShape: shapeId });
      if (shapeId) {
        console.log(`Selected shape: ${shapeId}`);
      }
    },

    setCurrentActivity: (activityId: string | null) => {
      set({ currentActivity: activityId });
      if (activityId) {
        console.log(`Started activity: ${activityId}`);
      }
    },

    toggleTeacherMode: () => {
      set((state) => {
        const newMode = !state.showTeacherMode;
        console.log(`Switched to ${newMode ? 'teacher' : 'student'} mode`);
        return { showTeacherMode: newMode };
      });
    },

    // Activity management
    completeActivity: (activityId: string) => {
      set((state) => {
        if (!state.completedActivities.includes(activityId)) {
          const newCompleted = [...state.completedActivities, activityId];
          const newProgress = { ...state.studentProgress };
          
          // Update progress percentage for current grade
          const gradeActivities = curriculumData[state.currentGrade]?.activities || [];
          const gradeCompletedCount = newCompleted.filter(id => 
            gradeActivities.some(activity => activity.id === id)
          ).length;
          const gradeProgress = gradeActivities.length > 0 
            ? (gradeCompletedCount / gradeActivities.length) * 100 
            : 0;
          
          newProgress[state.currentGrade] = gradeProgress;
          
          console.log(`Activity completed: ${activityId}`);
          console.log(`Grade ${state.currentGrade} progress: ${gradeProgress.toFixed(1)}%`);
          
          return {
            completedActivities: newCompleted,
            studentProgress: newProgress,
            currentActivity: null, // Clear current activity when completed
          };
        }
        return {};
      });
    },

    isActivityCompleted: (activityId: string) => {
      return get().completedActivities.includes(activityId);
    },

    getActivityProgress: () => {
      const state = get();
      const gradeData = curriculumData[state.currentGrade];
      if (!gradeData || !gradeData.activities) return 0;
      
      const totalActivities = gradeData.activities.length;
      const completedCount = state.completedActivities.filter(id =>
        gradeData.activities.some(activity => activity.id === id)
      ).length;
      
      return totalActivities > 0 ? (completedCount / totalActivities) * 100 : 0;
    },

    resetProgress: () => {
      set({
        completedActivities: [],
        studentProgress: {},
        currentActivity: null,
        selectedShape: null,
      });
      console.log('Progress reset');
    },

    // Computed properties (initialized)
    gradeData: curriculumData["K-1"],
    availableCivilizations: civilizations.filter(civ => 
      ["prehistoric", "ancient_egypt"].includes(civ.id)
    ),
  }))
);

// Subscribe to grade changes to update computed properties
useCurriculum.subscribe(
  (state) => state.currentGrade,
  (currentGrade) => {
    const gradeData = curriculumData[currentGrade];
    
    // Filter civilizations based on grade level
    const getFilteredCivilizations = () => {
      const gradeComplexity = {
        "K-1": ["prehistoric", "ancient_egypt"],
        "2-3": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece"],
        "4-5": ["prehistoric", "ancient_egypt", "mesopotamia", "ancient_greece", "ancient_rome", "islamic"],
        "6-8": civilizations.map(civ => civ.id)
      };
      
      const allowedCivs = gradeComplexity[currentGrade] || [];
      return civilizations.filter(civ => allowedCivs.includes(civ.id));
    };

    // Update the store with computed values
    useCurriculum.setState({
      gradeData,
      availableCivilizations: getFilteredCivilizations(),
    });
  }
);

// Optional: Persistence layer for student progress
const STORAGE_KEY = 'geometric-curriculum-progress';

// Load saved progress on initialization
const savedProgress = localStorage.getItem(STORAGE_KEY);
if (savedProgress) {
  try {
    const parsed = JSON.parse(savedProgress);
    useCurriculum.setState({
      completedActivities: parsed.completedActivities || [],
      studentProgress: parsed.studentProgress || {},
    });
  } catch (error) {
    console.warn('Failed to load saved progress:', error);
  }
}

// Save progress when it changes
useCurriculum.subscribe(
  (state) => ({ 
    completedActivities: state.completedActivities, 
    studentProgress: state.studentProgress 
  }),
  (progress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }
);
