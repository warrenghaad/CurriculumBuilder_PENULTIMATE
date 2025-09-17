// React Query hooks for API integration
import { useQuery } from '@tanstack/react-query';
import {
  fetchCulturalPeriods,
  fetchMaterialCulture,
  fetchLessons,
  fetchSpatialComplexityLevels,
  fetchMyths,
  type CulturalPeriod,
  type MaterialCulture,
  type Lesson,
  type SpatialComplexityLevel,
  type Myth
} from '../api';

// Cultural Periods
export const useCulturalPeriods = () => {
  return useQuery<CulturalPeriod[]>({
    queryKey: ['cultural-periods'],
    queryFn: fetchCulturalPeriods,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
};

// Material Culture
export const useMaterialCulture = (filters?: {
  periodId?: string;
  type?: string;
  spatialComplexity?: number;
}) => {
  return useQuery<MaterialCulture[]>({
    queryKey: ['material-culture', filters],
    queryFn: () => fetchMaterialCulture(filters),
    staleTime: 1000 * 60 * 5,
  });
};

// Lessons
export const useLessons = (filters?: {
  gradeLevel?: string;
  periodId?: string;
  spatialComplexity?: number;
}) => {
  return useQuery<Lesson[]>({
    queryKey: ['lessons', filters],
    queryFn: () => fetchLessons(filters),
    staleTime: 1000 * 60 * 5,
  });
};

// Spatial Complexity Levels
export const useSpatialComplexityLevels = () => {
  return useQuery<SpatialComplexityLevel[]>({
    queryKey: ['spatial-complexity-levels'],
    queryFn: fetchSpatialComplexityLevels,
    staleTime: 1000 * 60 * 5,
  });
};

// Myths (enhanced with additional filters)
export const useMyths = (filters?: {
  periodId?: string;
  spatialComplexity?: number;
  archetype?: string;
  mathematicalTheme?: string;
  gradeLevel?: string;
}) => {
  return useQuery<Myth[]>({
    queryKey: ['myths', filters],
    queryFn: () => fetchMyths(filters),
    staleTime: 1000 * 60 * 5,
  });
};

// Enhanced mythology system hooks
export const useNarrativeArcs = () => {
  return useQuery({
    queryKey: ['narrative-arcs'],
    queryFn: () => fetch('/api/narrative-arcs').then(res => res.json()),
    staleTime: 1000 * 60 * 5,
  });
};

export const useMotifs = () => {
  return useQuery({
    queryKey: ['motifs'],
    queryFn: () => fetch('/api/motifs').then(res => res.json()),
    staleTime: 1000 * 60 * 5,
  });
};