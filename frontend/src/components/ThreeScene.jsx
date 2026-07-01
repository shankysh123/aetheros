import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AccretionDisk() {
  const pointsRef = useRef();
  const innerPointsRef = useRef();
  const ringPointsRef = useRef();
  const { mouse } = useThree();

  const count = 3000;
  const outerPositions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + Math.pow(Math.random(), 2.2) * 5.0; 
      const theta = Math.random() * 2 * Math.PI;
      
      arr[i * 3] = r * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.12 * r;
      arr[i * 3 + 2] = r * Math.sin(theta);
    }
    return arr;
  }, []);

  const innerPositions = useMemo(() => {
    const innerCount = 1000;
    const arr = new Float32Array(innerCount * 3);
    for (let i = 0; i < innerCount; i++) {
      const r = 0.7 + Math.random() * 0.8;
      const theta = Math.random() * 2 * Math.PI;
      arr[i * 3] = r * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.25 * r;
      arr[i * 3 + 2] = r * Math.sin(theta);
    }
    return arr;
  }, []);

  const ringPositions = useMemo(() => {
    const ringCount = 800;
    const arr = new Float32Array(ringCount * 3);
    for (let i = 0; i < ringCount; i++) {
      const r = 3.8 + Math.random() * 0.3; // Outer clean orbit ring
      const theta = (i / ringCount) * 2 * Math.PI;
      arr[i * 3] = r * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.05;
      arr[i * 3 + 2] = r * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate outer disk
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.07;
      const targetX = mouse.x * 0.25;
      const targetY = mouse.y * 0.25;
      pointsRef.current.rotation.x = 0.6 + (targetY - pointsRef.current.rotation.x) * 0.05;
      pointsRef.current.rotation.z = (targetX - pointsRef.current.rotation.z) * 0.05;
    }

    // Rotate inner disk faster
    if (innerPointsRef.current) {
      innerPointsRef.current.rotation.y = -time * 0.12;
      innerPointsRef.current.rotation.x = 0.6 + (mouse.y * 0.25 - innerPointsRef.current.rotation.x) * 0.05;
      innerPointsRef.current.rotation.z = (mouse.x * 0.25 - innerPointsRef.current.rotation.z) * 0.05;
    }

    // Rotate outer dust ring slowly on inverse axis
    if (ringPointsRef.current) {
      ringPointsRef.current.rotation.y = time * 0.03;
      ringPointsRef.current.rotation.x = -0.4 + (mouse.y * 0.1 - ringPointsRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group>
      {/* Central Black Hole Core */}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      
      {/* Event Horizon Glow Ring */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <ringGeometry args={[0.71, 0.78, 64]} />
        <meshBasicMaterial color="#00f0ff" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>

      {/* Main Accretion Disk (Ice Blue) */}
      <group ref={pointsRef}>
        <Points positions={outerPositions} stride={3}>
          <PointMaterial
            transparent
            color="#00f0ff"
            size={0.055}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>
      </group>

      {/* Inner Accelerator Ring (White) */}
      <group ref={innerPointsRef}>
        <Points positions={innerPositions} stride={3}>
          <PointMaterial
            transparent
            color="#ffffff"
            size={0.075}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>
      </group>

      {/* Outer Dust Ring (Deep Blue Accent) */}
      <group ref={ringPointsRef}>
        <Points positions={ringPositions} stride={3}>
          <PointMaterial
            transparent
            color="#0284c7"
            size={0.07}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>
      </group>
    </group>
  );
}

// 3D Neural Morphing Hologram Avatar
function HologramAvatar({ status = "idle" }) {
  const pointsRef = useRef();
  const count = 1500;
  
  // Base sphere coordinates
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.3;
      
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.15;
      pointsRef.current.rotation.x = time * 0.08;
      
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      
      // Select parameters based on state
      let speed = 2.0;
      let amplitude = 0.06;
      if (status === "thinking") {
        speed = 8.0;
        amplitude = 0.3;
      } else if (status === "speaking") {
        speed = 5.0;
        amplitude = 0.2;
      }
      
      for (let i = 0; i < count; i++) {
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        const z = positions[i * 3 + 2];
        
        // Deform radius using spherical sine/cosine harmonics
        const rVal = Math.sqrt(x*x + y*y + z*z);
        const wave = Math.sin(x * 4.0 + time * speed) * Math.cos(y * 4.0 + time * speed) * amplitude;
        
        positionsAttr.array[i * 3] = x * (1.0 + wave);
        positionsAttr.array[i * 3 + 1] = y * (1.0 + wave);
        positionsAttr.array[i * 3 + 2] = z * (1.0 + wave);
      }
      positionsAttr.needsUpdate = true;
    }
  });

  // Dynamic hologram color matching active twin cogState
  let pColor = "#00f0ff"; // Idle cyan
  if (status === "thinking") pColor = "#ec4899"; // Thinking pink
  if (status === "speaking") pColor = "#10b981"; // Speaking emerald

  return (
    <group>
      {/* Dynamic Halo Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 8, 48]} />
        <meshBasicMaterial color={pColor} transparent opacity={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 4, time => time * 0.1, 0]}>
        <torusGeometry args={[1.65, 0.01, 8, 48]} />
        <meshBasicMaterial color={pColor} transparent opacity={0.1} />
      </mesh>

      <Points ref={pointsRef} positions={positions} stride={3}>
        <PointMaterial
          transparent
          color={pColor}
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

// Background accretion disk scene
export default function ThreeScene() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <AccretionDisk />
      </Canvas>
    </div>
  );
}

// Draggable window holographic twin avatar scene
export function AvatarScene({ status = "idle" }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(14,14,26,0.3) 0%, transparent 80%)' }}>
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00f0ff" />
        <HologramAvatar status={status} />
      </Canvas>
    </div>
  );
}
