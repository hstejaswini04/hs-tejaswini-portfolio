
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Environment,
  Lightformer,
  MeshTransmissionMaterial
} from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

function InfinityKnot({ reducedMotion }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current || reducedMotion) return;

    meshRef.current.rotation.y += delta * 0.12;

    meshRef.current.rotation.x =
      0.35 + state.pointer.y * 0.15;

    meshRef.current.rotation.z =
      state.pointer.x * 0.12;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.2}
      rotationIntensity={reducedMotion ? 0 : 0.15}
      floatIntensity={reducedMotion ? 0 : 0.5}
    >
      <mesh
        ref={meshRef}
        rotation={[0.35, 0.4, 0]}
      >
        <torusKnotGeometry
          args={[1.05, 0.32, 192, 32, 2, 3]}
        />

        <MeshTransmissionMaterial
          color="#b9dce8"
          transmission={1}
          thickness={0.8}
          roughness={0.12}
          ior={1.45}
          chromaticAberration={0.015}
          anisotropy={0.1}
          distortion={0.08}
          distortionScale={0.25}
          temporalDistortion={0}
          attenuationColor="#8bb9cf"
          attenuationDistance={2}
          resolution={256}
          samples={4}
          backside
        />
      </mesh>
    </Float>
  );
}

export default function GlassSculpture() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="glass-sculpture-container"
      aria-hidden="true"
    >
      <div className="sculpture-halo" />

      <Canvas
        camera={{
          position: [0, 0, 5.8],
          fov: 40
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true
        }}
        fallback={<div className="sculpture-fallback" />}
      >
        <ambientLight intensity={0.6} />

        <Environment resolution={128}>

          <Lightformer
            intensity={3}
            color="#e5f3fa"
            position={[0, 5, -2]}
            scale={[8, 4, 1]}
            rotation={[Math.PI / 2, 0, 0]}
          />

          <Lightformer
            intensity={2}
            color="#9dc5d8"
            position={[-4, 1, 2]}
            scale={[3, 7, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />

          <Lightformer
            intensity={1.5}
            color="#518ba5"
            position={[4, -1, 2]}
            scale={[3, 6, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />

          <Lightformer
            intensity={2}
            color="#dcebf2"
            position={[0, 0, -5]}
            scale={[5, 5, 1]}
          />

        </Environment>

        <InfinityKnot reducedMotion={reducedMotion} />

      </Canvas>

      <div className="sculpture-floor-shadow" />

      <p className="sculpture-signature">
        IMAGINE · EXPLORE · CREATE
      </p>
    </div>
  );
}
