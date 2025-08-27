import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { useCurriculum } from "../lib/stores/useCurriculum";
import { useGeometricInteraction } from "../hooks/useGeometricInteraction";
import ShapeManipulator from "./ShapeManipulator";

interface GeometricViewerProps {
  interactive?: boolean;
}

const GeometricViewer: React.FC<GeometricViewerProps> = ({ interactive = false }) => {
  const { selectedCivilization, currentGrade, selectedShape } = useCurriculum();
  const { handleShapeClick, selectedShapeId, isManipulating } = useGeometricInteraction();
  
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredShape, setHoveredShape] = useState<string | null>(null);

  // Rotate the group slowly for presentation
  useFrame((state, delta) => {
    if (groupRef.current && !isManipulating) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  // Basic shapes for different grade levels
  const getShapesForGrade = () => {
    switch (currentGrade) {
      case "K-1":
        return [
          { type: "box", position: [-2, 0, 0], color: "#ff6b6b", name: "Square" },
          { type: "sphere", position: [0, 0, 0], color: "#4ecdc4", name: "Circle" },
          { type: "cone", position: [2, 0, 0], color: "#45b7d1", name: "Triangle" },
        ];
      case "2-3":
        return [
          { type: "box", position: [-3, 0, 0], color: "#ff6b6b", name: "Cube" },
          { type: "sphere", position: [-1, 0, 0], color: "#4ecdc4", name: "Sphere" },
          { type: "cone", position: [1, 0, 0], color: "#45b7d1", name: "Cone" },
          { type: "cylinder", position: [3, 0, 0], color: "#f9ca24", name: "Cylinder" },
        ];
      case "4-5":
        return [
          { type: "octahedron", position: [-2, 1, 0], color: "#ff6b6b", name: "Octahedron" },
          { type: "tetrahedron", position: [0, 1, 0], color: "#4ecdc4", name: "Tetrahedron" },
          { type: "dodecahedron", position: [2, 1, 0], color: "#45b7d1", name: "Dodecahedron" },
          { type: "torus", position: [0, -1, 0], color: "#f9ca24", name: "Torus" },
        ];
      case "6-8":
        return [
          { type: "icosahedron", position: [-3, 0, 0], color: "#ff6b6b", name: "Icosahedron" },
          { type: "octahedron", position: [-1, 0, 0], color: "#4ecdc4", name: "Octahedron" },
          { type: "tetrahedron", position: [1, 0, 0], color: "#45b7d1", name: "Tetrahedron" },
          { type: "dodecahedron", position: [3, 0, 0], color: "#f9ca24", name: "Dodecahedron" },
        ];
      default:
        return [];
    }
  };

  const renderShape = (shape: any, index: number) => {
    const isHovered = hoveredShape === `${shape.type}-${index}`;
    const isSelected = selectedShapeId === `${shape.type}-${index}`;
    const scale = isHovered ? 1.2 : isSelected ? 1.1 : 1;

    const commonProps = {
      position: shape.position,
      scale: [scale, scale, scale],
      onClick: interactive ? () => handleShapeClick(`${shape.type}-${index}`) : undefined,
      onPointerOver: () => setHoveredShape(`${shape.type}-${index}`),
      onPointerOut: () => setHoveredShape(null),
    };

    const material = (
      <meshStandardMaterial 
        color={shape.color} 
        transparent 
        opacity={isHovered ? 0.8 : 0.7}
        roughness={0.3}
        metalness={0.1}
      />
    );

    switch (shape.type) {
      case "box":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <boxGeometry args={[1, 1, 1]} />
            {material}
          </mesh>
        );
      case "sphere":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <sphereGeometry args={[0.5, 32, 32]} />
            {material}
          </mesh>
        );
      case "cone":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <coneGeometry args={[0.5, 1, 8]} />
            {material}
          </mesh>
        );
      case "cylinder":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <cylinderGeometry args={[0.5, 0.5, 1, 8]} />
            {material}
          </mesh>
        );
      case "octahedron":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <octahedronGeometry args={[0.7]} />
            {material}
          </mesh>
        );
      case "tetrahedron":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <tetrahedronGeometry args={[0.7]} />
            {material}
          </mesh>
        );
      case "dodecahedron":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <dodecahedronGeometry args={[0.6]} />
            {material}
          </mesh>
        );
      case "icosahedron":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <icosahedronGeometry args={[0.6]} />
            {material}
          </mesh>
        );
      case "torus":
        return (
          <mesh key={`${shape.type}-${index}`} {...commonProps}>
            <torusGeometry args={[0.6, 0.2, 16, 32]} />
            {material}
          </mesh>
        );
      default:
        return null;
    }
  };

  const shapes = getShapesForGrade();

  return (
    <group ref={groupRef}>
      {/* Render shapes */}
      {shapes.map((shape, index) => renderShape(shape, index))}
      
      {/* Shape labels */}
      {shapes.map((shape, index) => (
        <Text
          key={`label-${shape.type}-${index}`}
          position={[shape.position[0], shape.position[1] - 1.5, shape.position[2]]}
          fontSize={0.3}
          color="black"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter.json"
        >
          {shape.name}
        </Text>
      ))}

      {/* Interactive manipulator */}
      {interactive && selectedShapeId && (
        <ShapeManipulator shapeId={selectedShapeId} />
      )}
    </group>
  );
};

export default GeometricViewer;
