"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import type { Group } from "three";

const FLOOR_Y = 0;

/** Камера отодвигается на узких экранах, чтобы композиция влезала по ширине */
function CameraRig() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.set(0, 1.6, 7.6 * Math.max(1, 1.1 / aspect));
    camera.lookAt(0, 1.25, 0);
  }, [camera, size]);
  return null;
}

const PLASTER = "#ede6dc";
const CLAY = "#b56b5c";
const WOOD = "#a07c58";

function Vase({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Ваза */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.28, 24]} />
        <meshStandardMaterial color={CLAY} roughness={0.5} />
      </mesh>
      {/* Стебель */}
      <mesh position={[0.03, 0.5, 0]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.012, 0.016, 0.55, 8]} />
        <meshStandardMaterial color="#6f7a52" roughness={0.8} />
      </mesh>
      {/* Лист */}
      <mesh position={[0.1, 0.52, 0]} rotation={[0, 0.4, -0.9]}>
        <boxGeometry args={[0.015, 0.2, 0.07]} />
        <meshStandardMaterial color="#6f7a52" roughness={0.8} />
      </mesh>
      {/* Бутон: вытянутая сфера, слегка наклонена */}
      <mesh position={[0.12, 0.8, 0]} rotation={[0, 0, -0.35]} scale={[1, 1.4, 1]}>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial color={CLAY} roughness={0.6} />
      </mesh>
    </group>
  );
}

/**
 * 3D-натюрморт: арка-фон, тумбочка с вазой и цветком справа,
 * куб с диагональным цилиндром слева. Всё стоит на полу (y=0).
 */
function StillLife({ still }: { still: boolean }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!still && group.current) group.current.rotation.y += delta * 0.08;
  });

  const plaster = <meshStandardMaterial color={PLASTER} roughness={0.95} />;

  return (
    <Float
      speed={still ? 0 : 1}
      rotationIntensity={still ? 0 : 0.1}
      floatIntensity={still ? 0 : 0.25}
    >
      <group ref={group} position={[0, FLOOR_Y, 0]} rotation={[0, -0.3, 0]}>
        {/* Арка-фон */}
        <mesh position={[0, 2.1, -0.6]}>
          <torusGeometry args={[1.15, 0.18, 32, 64, Math.PI]} />
          {plaster}
        </mesh>
        <mesh position={[-1.15, 1.05, -0.6]}>
          <cylinderGeometry args={[0.18, 0.22, 2.1, 32]} />
          {plaster}
        </mesh>
        <mesh position={[1.15, 1.05, -0.6]}>
          <cylinderGeometry args={[0.18, 0.22, 2.1, 32]} />
          {plaster}
        </mesh>

        {/* Тумбочка справа */}
        <group position={[1.55, 0, 0.55]}>
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[0.72, 0.46, 0.48]} />
            <meshStandardMaterial color={WOOD} roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.515, 0]}>
            <boxGeometry args={[0.78, 0.05, 0.54]} />
            <meshStandardMaterial color={PLASTER} roughness={0.9} />
          </mesh>
          {/* Ваза с цветком на тумбочке */}
          <Vase position={[0.1, 0.54, 0]} />
        </group>

        {/* Слева: куб + диагональный цилиндр, опёртый на него */}
        <mesh position={[-1.55, 0.28, 0.5]}>
          <boxGeometry args={[0.56, 0.56, 0.56]} />
          {plaster}
        </mesh>
        <mesh
          position={[-0.92, 0.8, 0.5]}
          rotation={[0, 0, 0.29]}
        >
          <cylinderGeometry args={[0.085, 0.085, 1.5, 24]} />
          <meshStandardMaterial color={CLAY} roughness={0.55} />
        </mesh>

        {/* Малая сфера впереди слева */}
        <mesh position={[-0.5, 0.17, 1.05]}>
          <sphereGeometry args={[0.17, 32, 32]} />
          {plaster}
        </mesh>
      </group>
    </Float>
  );
}

export default function ArchScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const still =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Рендерим 3D только пока сцена на экране
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={inView && !still ? "always" : "never"}
        camera={{ position: [0, 1.6, 7.6], fov: 35 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        aria-hidden="true"
        style={{ pointerEvents: "none" }}
      >
        <CameraRig />
        <ambientLight intensity={0.6} color="#f6f1eb" />
        <directionalLight position={[4, 7, 5]} intensity={1.15} />
        <directionalLight position={[-5, 3, -3]} intensity={0.35} color="#c97e6d" />
        <StillLife still={still} />
        <ContactShadows
          position={[0, FLOOR_Y, 0]}
          opacity={0.32}
          scale={10}
          blur={2.6}
          far={3.2}
          color="#2d2a26"
        />
      </Canvas>
    </div>
  );
}
