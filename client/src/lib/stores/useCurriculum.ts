import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { CulturalPeriod } from "../api";
// Note: curriculumData import removed - using API data instead

export type GradeLevel = "K-1" | "2-3" | "4-5" | "6-8";

interface CurriculumState {
  // Current state
  currentGrade: GradeLevel;
  selectedCivilization: CulturalPeriod | null;
  selectedShape: string | null;
  currentActivity: string | null;
  showTeacherMode: boolean;
  
  // Progress tracking
  completedActivities: string[];
  studentProgress: Record<string, number>;
  
  // Actions
  setCurrentGrade: (grade: GradeLevel) => void;
  setSelectedCivilization: (civilization: CulturalPeriod | null) => void;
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
  availableCivilizations: CulturalPeriod[];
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
      set({
        currentGrade: grade,
        selectedCivilization: null, // Reset civilization when grade changes
      });
      
      console.log(`Grade changed to: ${grade}`);
    },

    setSelectedCivilization: (civilization: CulturalPeriod | null) => {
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
          
          console.log(`Activity completed: ${activityId}`);
          
          return {
            completedActivities: newCompleted,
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
      return state.completedActivities.length * 10; // Simple progress calculation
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
    gradeData: {},
    availableCivilizations: [],
  }))
);

// Grade changes are handled in the action itself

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
