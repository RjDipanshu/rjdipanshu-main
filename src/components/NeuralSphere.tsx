import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, PointMaterial, Points } from "@react-three/drei";
import * as THREE from "three";

// Generate points for neural network sphere
function generateSpherePoints(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    // Create gradient colors from cyan to purple
    const t = Math.random();
    colors[i * 3] = 0.2 + t * 0.6; // R
    colors[i * 3 + 1] = 0.8 - t * 0.4; // G
    colors[i * 3 + 2] = 1; // B
  }

  return { positions, colors };
}

function ParticleSphere({ mousePosition }: { mousePosition: React.RefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const innerPointsRef = useRef<THREE.Points>(null);
  
  const { positions, colors } = useMemo(() => generateSpherePoints(2000, 2), []);
  const { positions: innerPositions, colors: innerColors } = useMemo(
    () => generateSpherePoints(1000, 1.2),
    []
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (pointsRef.current) {
      // Smooth rotation
      pointsRef.current.rotation.y = time * 0.1;
      pointsRef.current.rotation.x = Math.sin(time * 0.05) * 0.1;
      
      // Mouse follow with smoothing
      if (mousePosition.current) {
        const targetRotationX = mousePosition.current.y * 0.3;
        const targetRotationZ = mousePosition.current.x * 0.3;
        pointsRef.current.rotation.x += (targetRotationX - pointsRef.current.rotation.x) * 0.02;
        pointsRef.current.rotation.z += (targetRotationZ - pointsRef.current.rotation.z) * 0.02;
      }
    }

    if (innerPointsRef.current) {
      innerPointsRef.current.rotation.y = -time * 0.15;
      innerPointsRef.current.rotation.z = time * 0.08;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Outer sphere */}
        <Points ref={pointsRef} positions={positions} stride={3}>
          <PointMaterial
            transparent
            vertexColors
            size={0.03}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Points>

        {/* Inner sphere */}
        <Points ref={innerPointsRef} positions={innerPositions} stride={3}>
          <PointMaterial
            transparent
            color="#00d4ff"
            size={0.05}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.8}
          />
        </Points>

        {/* Core glow */}
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene({ mousePosition }: { mousePosition: React.RefObject<{ x: number; y: number }> }) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#00d4ff"
        castShadow
      />
      <spotLight
        position={[-10, -10, -10]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#a855f7"
      />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#00d4ff" />

      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* Main particle sphere */}
      <ParticleSphere mousePosition={mousePosition} />
    </>
  );
}

export const NeuralSphere = () => {
  const mousePosition = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      mousePosition.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      };
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="w-full h-full"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene mousePosition={mousePosition} />
        </Suspense>
      </Canvas>
    </div>
  );
};
