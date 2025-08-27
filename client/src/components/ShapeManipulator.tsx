import React, { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { RotateCcw, Move, RotateCw, ZoomIn, ZoomOut } from "lucide-react";

interface ShapeManipulatorProps {
  shapeId: string;
}

const ShapeManipulator: React.FC<ShapeManipulatorProps> = ({ shapeId }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [manipulationMode, setManipulationMode] = useState<'rotate' | 'scale' | 'move'>('rotate');
  const [isManipulating, setIsManipulating] = useState(false);
  const { camera } = useThree();

  const [rotation, setRotation] = useState([0, 0, 0]);
  const [scale, setScale] = useState([1, 1, 1]);
  const [position, setPosition] = useState([0, 0, 0]);

  useFrame((state, delta) => {
    if (groupRef.current && isManipulating) {
      switch (manipulationMode) {
        case 'rotate':
          groupRef.current.rotation.y += delta;
          setRotation([
            groupRef.current.rotation.x,
            groupRef.current.rotation.y,
            groupRef.current.rotation.z
          ]);
          break;
        case 'scale':
          const scaleOscillation = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
          groupRef.current.scale.setScalar(scaleOscillation);
          setScale([scaleOscillation, scaleOscillation, scaleOscillation]);
          break;
        case 'move':
          const moveX = Math.sin(state.clock.elapsedTime) * 0.5;
          groupRef.current.position.x = moveX;
          setPosition([moveX, groupRef.current.position.y, groupRef.current.position.z]);
          break;
      }
    }
  });

  const resetShape = () => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0, 0, 0);
      groupRef.current.scale.set(1, 1, 1);
      groupRef.current.position.set(0, 0, 0);
      setRotation([0, 0, 0]);
      setScale([1, 1, 1]);
      setPosition([0, 0, 0]);
    }
    setIsManipulating(false);
  };

  const startManipulation = (mode: 'rotate' | 'scale' | 'move') => {
    setManipulationMode(mode);
    setIsManipulating(true);
  };

  const stopManipulation = () => {
    setIsManipulating(false);
  };

  return (
    <group ref={groupRef}>
      {/* Shape being manipulated (placeholder - in real app would render actual shape) */}
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color="#4f46e5" 
          transparent 
          opacity={0.7}
          wireframe={isManipulating}
        />
      </mesh>

      {/* Control Panel */}
      <Html
        position={[0, 2, 0]}
        center
        distanceFactor={8}
        transform
        occlude
      >
        <div className="bg-white rounded-lg shadow-lg p-4 border min-w-64">
          <div className="mb-3">
            <h4 className="font-semibold text-sm mb-2">Shape Manipulator</h4>
            <Badge variant="outline" className="text-xs">
              Shape ID: {shapeId}
            </Badge>
          </div>

          {/* Control Buttons */}
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-600 mb-2">Manipulation Mode:</p>
              <div className="grid grid-cols-3 gap-1">
                <Button
                  size="sm"
                  variant={manipulationMode === 'rotate' ? 'default' : 'outline'}
                  onClick={() => startManipulation('rotate')}
                  className="p-2"
                >
                  <RotateCw className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant={manipulationMode === 'scale' ? 'default' : 'outline'}
                  onClick={() => startManipulation('scale')}
                  className="p-2"
                >
                  <ZoomIn className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant={manipulationMode === 'move' ? 'default' : 'outline'}
                  onClick={() => startManipulation('move')}
                  className="p-2"
                >
                  <Move className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Current Values Display */}
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span>Rotation:</span>
                <span className="font-mono">
                  ({rotation[0].toFixed(1)}, {rotation[1].toFixed(1)}, {rotation[2].toFixed(1)})
                </span>
              </div>
              <div className="flex justify-between">
                <span>Scale:</span>
                <span className="font-mono">
                  {scale[0].toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Position:</span>
                <span className="font-mono">
                  ({position[0].toFixed(1)}, {position[1].toFixed(1)}, {position[2].toFixed(1)})
                </span>
              </div>
            </div>

            {/* Control Actions */}
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant={isManipulating ? "destructive" : "default"}
                onClick={isManipulating ? stopManipulation : () => startManipulation(manipulationMode)}
                className="flex-1"
              >
                {isManipulating ? "Stop" : "Start"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={resetShape}
                className="p-2"
              >
                <RotateCcw className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Educational Information */}
          <div className="mt-3 pt-3 border-t">
            <p className="text-xs text-gray-600">
              <strong>Learning Goal:</strong> Understand how geometric transformations 
              affect shape properties while preserving essential characteristics.
            </p>
          </div>
        </div>
      </Html>
    </group>
  );
};

export default ShapeManipulator;
