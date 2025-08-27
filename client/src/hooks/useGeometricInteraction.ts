import React, { useState, useCallback, useEffect } from "react";
import { useKeyboardControls } from "@react-three/drei";

export interface GeometricInteraction {
  selectedShapeId: string | null;
  isManipulating: boolean;
  manipulationMode: 'rotate' | 'scale' | 'move';
  handleShapeClick: (shapeId: string) => void;
  setManipulationMode: (mode: 'rotate' | 'scale' | 'move') => void;
  startManipulation: () => void;
  stopManipulation: () => void;
  resetShape: () => void;
}

// Controls mapping
enum Controls {
  select = 'select',
  rotate = 'rotate',
  reset = 'reset',
  next = 'next',
  previous = 'previous',
}

export const useGeometricInteraction = (): GeometricInteraction => {
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [isManipulating, setIsManipulating] = useState(false);
  const [manipulationMode, setManipulationMode] = useState<'rotate' | 'scale' | 'move'>('rotate');

  // Get keyboard controls
  const [, getKeys] = useKeyboardControls<Controls>();

  const handleShapeClick = useCallback((shapeId: string) => {
    setSelectedShapeId(shapeId);
    console.log('Shape selected:', shapeId);
  }, []);

  const startManipulation = useCallback(() => {
    if (selectedShapeId) {
      setIsManipulating(true);
      console.log(`Starting ${manipulationMode} manipulation for shape:`, selectedShapeId);
    }
  }, [selectedShapeId, manipulationMode]);

  const stopManipulation = useCallback(() => {
    setIsManipulating(false);
    console.log('Stopped manipulation');
  }, []);

  const resetShape = useCallback(() => {
    setIsManipulating(false);
    console.log('Reset shape:', selectedShapeId);
  }, [selectedShapeId]);

  // Handle keyboard controls
  const handleKeyboardInput = useCallback(() => {
    const { select, rotate, reset } = getKeys();
    
    if (select && selectedShapeId && !isManipulating) {
      startManipulation();
    }
    
    if (rotate) {
      setManipulationMode('rotate');
    }
    
    if (reset) {
      resetShape();
    }
  }, [selectedShapeId, isManipulating, startManipulation, resetShape, getKeys]);

  // Listen for keyboard inputs
  useEffect(() => {
    const interval = setInterval(handleKeyboardInput, 100);
    return () => clearInterval(interval);
  }, [handleKeyboardInput]);

  return {
    selectedShapeId,
    isManipulating,
    manipulationMode,
    handleShapeClick,
    setManipulationMode,
    startManipulation,
    stopManipulation,
    resetShape,
  };
};
