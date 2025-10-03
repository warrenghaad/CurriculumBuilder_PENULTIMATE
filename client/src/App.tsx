import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { KeyboardControls, OrbitControls } from "@react-three/drei";
import CurriculumPlatform from "./components/CurriculumPlatform";
import "@fontsource/inter";
import "./index.css";

// Define control keys for interaction
const controls = [
  { name: "select", keys: ["Space"] },
  { name: "rotate", keys: ["KeyR"] },
  { name: "reset", keys: ["KeyE"] },
  { name: "next", keys: ["ArrowRight"] },
  { name: "previous", keys: ["ArrowLeft"] },
];

function App() {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', position: 'relative' }}>
      <KeyboardControls map={controls}>
        <CurriculumPlatform />
      </KeyboardControls>
    </div>
  );
}

export default App;
