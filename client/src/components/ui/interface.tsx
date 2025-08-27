import React from "react";

// Common interface definitions for UI components

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface InteractiveProps {
  onClick?: () => void;
  onHover?: () => void;
  disabled?: boolean;
}

export interface GeometricElementProps extends BaseComponentProps, InteractiveProps {
  id: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  color?: string;
  opacity?: number;
}

export interface CulturalContextProps extends BaseComponentProps {
  civilizationId: string;
  showDetails?: boolean;
  interactive?: boolean;
}

export interface ActivityProps extends BaseComponentProps {
  activityId: string;
  gradeLevel: string;
  onComplete?: (activityId: string) => void;
  onStart?: (activityId: string) => void;
}

export interface ProgressProps extends BaseComponentProps {
  value: number;
  maxValue?: number;
  showLabel?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export interface TimelineProps extends BaseComponentProps {
  events: TimelineEvent[];
  selectedEventId?: string;
  onEventSelect?: (eventId: string) => void;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  category?: string;
  color?: string;
}

export interface ManipulatorProps extends BaseComponentProps {
  targetId: string;
  mode: 'rotate' | 'scale' | 'translate';
  onModeChange?: (mode: 'rotate' | 'scale' | 'translate') => void;
  onComplete?: () => void;
}

export interface ViewerProps extends BaseComponentProps {
  interactive?: boolean;
  showControls?: boolean;
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
}

// Grade-specific interfaces
export interface GradeLevelProps {
  level: "K-1" | "2-3" | "4-5" | "6-8";
  focusArea: string;
  complexity: 'basic' | 'intermediate' | 'advanced';
}

export interface AssessmentProps extends BaseComponentProps {
  criteria: AssessmentCriterion[];
  studentId?: string;
  onSubmit?: (scores: Record<string, number>) => void;
}

export interface AssessmentCriterion {
  id: string;
  name: string;
  description: string;
  maxScore: number;
  rubricLevels: RubricLevel[];
}

export interface RubricLevel {
  score: number;
  label: string;
  description: string;
}

// Teacher resource interfaces
export interface LessonPlanProps extends BaseComponentProps {
  lessonId: string;
  gradeLevel: string;
  duration: number;
  materials: string[];
  objectives: string[];
}

export interface ResourceDownloadProps extends BaseComponentProps {
  resourceType: 'template' | 'rubric' | 'guide' | 'activity';
  title: string;
  description?: string;
  fileUrl?: string;
  onDownload?: () => void;
}

// Shape manipulation interfaces
export interface ShapeProperties {
  id: string;
  type: 'geometric' | 'organic' | 'cultural';
  complexity: 'basic' | 'intermediate' | 'advanced';
  culturalOrigin?: string;
  symbolism?: string[];
}

export interface ManipulationState {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  isActive: boolean;
  mode: 'rotate' | 'scale' | 'translate';
}

// Cultural context interfaces
export interface CivilizationData {
  id: string;
  name: string;
  period: string;
  location: string;
  geometricContributions: string[];
  culturalContext: string;
  symbols: CulturalSymbol[];
  patterns: GeometricPattern[];
}

export interface CulturalSymbol {
  id: string;
  name: string;
  meaning: string;
  shapes: string[];
  deity?: string;
  culturalSignificance: string;
}

export interface GeometricPattern {
  id: string;
  name: string;
  description: string;
  type: 'tessellation' | 'radial' | 'linear' | 'spiral';
  complexity: 'basic' | 'intermediate' | 'advanced';
  culturalOrigin: string;
}

// Accessibility interfaces
export interface A11yProps {
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-hidden'?: boolean;
  role?: string;
  tabIndex?: number;
}

// Responsive design interfaces
export interface ResponsiveProps {
  mobile?: boolean;
  tablet?: boolean;
  desktop?: boolean;
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl';
}

// Animation and interaction interfaces
export interface AnimationProps {
  duration?: number;
  delay?: number;
  easing?: string;
  loop?: boolean;
  autoPlay?: boolean;
}

export interface InteractionState {
  isHovered: boolean;
  isSelected: boolean;
  isDragging: boolean;
  isManipulating: boolean;
}

// Error and loading states
export interface LoadingState {
  isLoading: boolean;
  progress?: number;
  message?: string;
}

export interface ErrorState {
  hasError: boolean;
  error?: Error;
  errorMessage?: string;
  retryAction?: () => void;
}

// Navigation and routing interfaces
export interface NavigationProps extends BaseComponentProps {
  currentPath: string;
  onNavigate?: (path: string) => void;
  items: NavigationItem[];
}

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon?: React.ComponentType;
  badge?: string | number;
}

// Form and input interfaces
export interface FormFieldProps extends BaseComponentProps {
  id: string;
  label: string;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}

// Theme and styling interfaces
export interface ThemeProps {
  theme?: 'light' | 'dark' | 'auto';
  primaryColor?: string;
  accentColor?: string;
  culturalTheme?: string;
}

export interface StyleVariants {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';
  color?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

// Export utility type helpers
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredProps<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type WithChildren<T = {}> = T & { children: React.ReactNode };
export type ComponentWithRef<T, P = {}> = React.ForwardRefExoticComponent<P & React.RefAttributes<T>>;

// Default export for common interfaces
export default {
  BaseComponentProps,
  InteractiveProps,
  GeometricElementProps,
  CulturalContextProps,
  ActivityProps,
  ProgressProps,
  A11yProps,
  ResponsiveProps,
  AnimationProps,
  LoadingState,
  ErrorState,
  StyleVariants,
};
