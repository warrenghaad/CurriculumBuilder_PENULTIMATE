// API client for educational platform backend

const API_BASE = 'http://localhost:5000/api';

export interface CulturalPeriod {
  id: string;
  name: string;
  description: string;
  timeRange: string;
  location: string;
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
  };
  visualStyle: string;
  culturalAesthetic: string;
  spatialComplexityMin: number;
  spatialComplexityMax: number;
  sortOrder: number;
  isActive: boolean;
}

export interface MaterialCulture {
  id: number;
  periodId: string;
  name: string;
  type: string;
  description: string;
  significance: string;
  primaryImageUrl: string;
  geometricFeatures: string[];
  spatialComplexity: number;
  mathematicalConcepts: string[];
  creationPurpose: string;
  socialSignificance: string;
  craftingTechniques: string[];
}

export interface Lesson {
  id: number;
  periodId: string;
  title: string;
  spatialComplexity: number;
  mathematicalObjective: string;
  artisticObjective: string;
  unifiedLearningGoal: string;
  estimatedDuration: number;
  gradeLevel: string;
  isActive: boolean;
  spatialThinkingChallenges: string[];
  artisticCreationTasks: string[];
  mathematicalAnalysisTasks: string[];
  spatialComplexityDemonstration: string;
  crossDisciplinaryConnections: string[];
  openingHook: string;
  culturalImmersion: { period: string; setting: string };
  problemScenario: string;
}

export interface SpatialComplexityLevel {
  level: number;
  name: string;
  description: string;
  mathematicalConcepts: string[];
  cognitiveSkills: string[];
  artisticTechniques: string[];
  masteryIndicators: string[];
}

export interface Myth {
  id: string;
  periodId: string;
  title: string;
  description: string;
  spatialComplexity: number;
  moralLesson: string;
  geometricElements: string[];
  storyContent: string;
  // Enhanced properties for comprehensive myth system
  archetype?: string;
  mathematicalTheme?: string;
  gradeAppropriate?: string[];
  culturalContext?: string;
  educationalObjective?: string;
}

// API Functions
export async function fetchCulturalPeriods(): Promise<CulturalPeriod[]> {
  const response = await fetch(`${API_BASE}/periods`);
  if (!response.ok) throw new Error('Failed to fetch cultural periods');
  return response.json();
}

export async function fetchMaterialCulture(filters?: {
  periodId?: string;
  type?: string;
  spatialComplexity?: number;
}): Promise<MaterialCulture[]> {
  const params = new URLSearchParams();
  if (filters?.periodId) params.set('periodId', filters.periodId);
  if (filters?.type) params.set('type', filters.type);
  if (filters?.spatialComplexity !== undefined) params.set('spatialComplexity', String(filters.spatialComplexity));
  
  const response = await fetch(`${API_BASE}/material-culture?${params}`);
  if (!response.ok) throw new Error('Failed to fetch material culture');
  return response.json();
}

export async function fetchLessons(filters?: {
  gradeLevel?: string;
  periodId?: string;
  spatialComplexity?: number;
}): Promise<Lesson[]> {
  const params = new URLSearchParams();
  if (filters?.gradeLevel) params.set('gradeLevel', filters.gradeLevel);
  if (filters?.periodId) params.set('periodId', filters.periodId);
  if (filters?.spatialComplexity !== undefined) params.set('spatialComplexity', String(filters.spatialComplexity));
  
  const response = await fetch(`${API_BASE}/lessons?${params}`);
  if (!response.ok) throw new Error('Failed to fetch lessons');
  return response.json();
}

export async function fetchSpatialComplexityLevels(): Promise<SpatialComplexityLevel[]> {
  const response = await fetch(`${API_BASE}/spatial-complexity`);
  if (!response.ok) throw new Error('Failed to fetch spatial complexity levels');
  return response.json();
}

export async function fetchMyths(filters?: {
  periodId?: string;
  spatialComplexity?: number;
  archetype?: string;
  mathematicalTheme?: string;
  gradeLevel?: string;
}): Promise<Myth[]> {
  const params = new URLSearchParams();
  if (filters?.periodId) params.set('periodId', filters.periodId);
  if (filters?.spatialComplexity !== undefined) params.set('spatialComplexity', String(filters.spatialComplexity));
  if (filters?.archetype) params.set('archetype', filters.archetype);
  if (filters?.mathematicalTheme) params.set('mathematicalTheme', filters.mathematicalTheme);
  if (filters?.gradeLevel) params.set('gradeLevel', filters.gradeLevel);
  
  const response = await fetch(`${API_BASE}/myths?${params}`);
  if (!response.ok) throw new Error('Failed to fetch myths');
  return response.json();
}