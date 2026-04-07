import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshPhysicalMaterial } from 'three';

export const ProceduralBee = (props) => {
  const group = useRef();
  const leftWing = useRef();
  const rightWing = useRef();

  // Premium Materials
  const yellowMat = <meshStandardMaterial color="#ffc107" roughness={0.6} metalness={0.1} bumpScale={0.05} />
  const blackShellMat = <meshPhysicalMaterial color="#111111" roughness={0.2} metalness={0.8} clearcoat={1.0} clearcoatRoughness={0.1} />
  
  // Iridescent Glass Wings
  const wingMat = <meshPhysicalMaterial 
    color="#ffffff" 
    transmission={0.9} 
    opacity={1} 
    transparent={true} 
    roughness={0} 
    ior={1.5}
    thickness={0.1}
    side={2}
    iridescence={1}
    iridescenceIOR={1.3}
    iridescenceThicknessRange={[100, 400]}
  />

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Ultra-smooth, high-frequency flapping using absolute sine to simulate blur/motion
    if (leftWing.current && rightWing.current) {
      leftWing.current.rotation.z = Math.sin(t * 80) * 0.5 + 0.4;
      rightWing.current.rotation.z = -Math.sin(t * 80) * 0.5 - 0.4;
    }
    
    // Tiny subtle body hover
    if (group.current) {
      group.current.position.y = Math.sin(t * 5) * 0.05;
    }
  });

  return (
    <group ref={group} {...props} dispose={null}>
       {/* MASSIVE Size scale as requested */}
      <group scale={[2.5, 2.5, 2.5]}>
        
        {/* === HEAD === */}
        <mesh position={[0, -0.05, 0.7]} scale={[1, 0.9, 0.9]}>
          <sphereGeometry args={[0.3, 64, 64]} />
          {blackShellMat}
        </mesh>
        
        {/* === EYES (Glossy Black Bug Eyes) === */}
        <mesh position={[0.15, 0.05, 0.9]} rotation={[0, Math.PI/6, 0]}>
          <capsuleGeometry args={[0.12, 0.1, 32, 32]} />
          <meshPhysicalMaterial color="#000000" roughness={0} metalness={0.9} clearcoat={1} />
        </mesh>
        <mesh position={[-0.15, 0.05, 0.9]} rotation={[0, -Math.PI/6, 0]}>
          <capsuleGeometry args={[0.12, 0.1, 32, 32]} />
          <meshPhysicalMaterial color="#000000" roughness={0} metalness={0.9} clearcoat={1} />
        </mesh>

        {/* === ANTENNAE === */}
        <mesh position={[0.1, 0.2, 0.85]} rotation={[0.5, 0.2, -0.2]}>
          <cylinderGeometry args={[0.01, 0.02, 0.3, 16]} />
          {blackShellMat}
        </mesh>
        <mesh position={[-0.1, 0.2, 0.85]} rotation={[0.5, -0.2, 0.2]}>
          <cylinderGeometry args={[0.01, 0.02, 0.3, 16]} />
          {blackShellMat}
        </mesh>
        
        {/* === THORAX (Fuzzy Yellow Core) === */}
        <mesh position={[0, 0, 0.2]} scale={[1.1, 1, 1.2]} >
          <sphereGeometry args={[0.45, 64, 64]} />
          {yellowMat}
        </mesh>

        {/* === ABDOMEN (Segmented shell) === */}
        {/* Stripe 1 (Black Shell base) */}
        <mesh position={[0, -0.02, -0.3]} scale={[1.05, 0.95, 1.1]} >
          <sphereGeometry args={[0.48, 64, 64]} />
          {blackShellMat}
        </mesh>
        
        {/* Stripe 2 (Yellow Band) */}
        <mesh position={[0, -0.05, -0.65]} scale={[0.95, 0.9, 1]} >
          <sphereGeometry args={[0.45, 64, 64]} />
          {yellowMat}
        </mesh>
        
        {/* Stripe 3 (Black Tail end) */}
        <mesh position={[0, -0.08, -0.95]} scale={[0.75, 0.7, 0.9]} >
          <sphereGeometry args={[0.42, 64, 64]} />
          {blackShellMat}
        </mesh>
        
        {/* Stinger */}
        <mesh position={[0, -0.1, -1.4]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.05, 0.3, 32]} />
          <meshPhysicalMaterial color="#000000" metalness={1} roughness={0} />
        </mesh>
        
        {/* === WINGS === */}
        {/* Left Wings (Forewing & Hindwing) */}
        <group position={[0.2, 0.3, 0.2]} ref={leftWing}>
          <mesh position={[0.5, 0.05, -0.2]} rotation={[0.1, 0, 0]}>
            <capsuleGeometry args={[0.2, 1.0, 4, 32]} />
            {wingMat}
          </mesh>
          <mesh position={[0.3, 0, -0.4]} rotation={[0.2, -0.2, 0]} scale={[0.8, 0.8, 0.8]}>
            <capsuleGeometry args={[0.15, 0.7, 4, 32]} />
            {wingMat}
          </mesh>
        </group>
        
        {/* Right Wings */}
        <group position={[-0.2, 0.3, 0.2]} ref={rightWing}>
          <mesh position={[-0.5, 0.05, -0.2]} rotation={[0.1, 0, 0]}>
            <capsuleGeometry args={[0.2, 1.0, 4, 32]} />
            {wingMat}
          </mesh>
          <mesh position={[-0.3, 0, -0.4]} rotation={[0.2, 0.2, 0]} scale={[0.8, 0.8, 0.8]}>
            <capsuleGeometry args={[0.15, 0.7, 4, 32]} />
            {wingMat}
          </mesh>
        </group>

      </group>
    </group>
  );
}
