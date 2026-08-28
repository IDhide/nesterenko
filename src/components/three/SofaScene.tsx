"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { DoubleSide, type Group, type PerspectiveCamera } from "three";

const FLOOR_Y = 0;

/** Полуширина и полувысота композиции (торшер — тумбочка, пол — верх торшера) */
const HALF_W = 2.2;
const HALF_H = 1.3;
/** Глубина композиции: при вращении объекты приближаются к камере примерно на столько */
const DEPTH = 2.1;
/** Запас кадра: парение Float и тени под объектами не должны резаться краем */
const MARGIN = 0.15;

/**
 * Подбирает дистанцию камеры так, чтобы композиция целиком влезала в кадр
 * на любой диагонали: считает нужную дистанцию по ширине и по высоте
 * и берёт большую. Формула ведётся от ближайшей к камере плоскости
 * (dist - DEPTH), иначе на широких низких канвасах передние объекты
 * срезаются нижней границей кадра, когда группа поворачивается к зрителю.
 */
function CameraRig() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    const persp = camera as PerspectiveCamera;
    const tanHalfFov = Math.tan((persp.fov * Math.PI) / 360);
    const dist =
      Math.max(HALF_H / tanHalfFov, HALF_W / (tanHalfFov * aspect)) +
      DEPTH +
      MARGIN;
    camera.position.set(0, 1.3, dist);
    camera.lookAt(0, 0.9, 0);
  }, [camera, size]);
  return null;
}

const PLASTER = "#ede6dc";
const CLAY = "#b56b5c";
const WOOD = "#a07c58";
const FABRIC = "#ded4c4";
const BRONZE = "#4a4038";
const SHADE = "#f3ead9";
const GLOW = "#ffcf8f";

/** Статичные пропсы Canvas — в константах модуля, не пересоздаются на рендер */
const CAMERA = { position: [0, 1.5, 7.6], fov: 35 } as const;
const DPR: [number, number] = [1, 1.5];
const GL = { alpha: true, antialias: true } as const;
const CANVAS_STYLE = { pointerEvents: "none" } as const;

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

/** Двухместный диван на деревянных ножках, с подушками и акцентной подушкой */
function Sofa({ position }: { position: [number, number, number] }) {
  const fabric = <meshStandardMaterial color={FABRIC} roughness={0.95} />;
  return (
    <group position={position}>
      {/* Ножки */}
      {([
        [-0.95, -0.36],
        [0.95, -0.36],
        [-0.95, 0.36],
        [0.95, 0.36],
      ] as const).map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.09, z]}>
          <cylinderGeometry args={[0.03, 0.024, 0.18, 12]} />
          <meshStandardMaterial color={WOOD} roughness={0.6} />
        </mesh>
      ))}

      {/* Основание */}
      <mesh position={[0, 0.33, 0]}>
        <boxGeometry args={[2.3, 0.3, 0.95]} />
        {fabric}
      </mesh>

      {/* Спинка */}
      <mesh position={[0, 0.79, -0.375]}>
        <boxGeometry args={[2.3, 0.62, 0.2]} />
        {fabric}
      </mesh>

      {/* Подлокотники */}
      <mesh position={[-1.03, 0.69, 0]}>
        <boxGeometry args={[0.24, 0.42, 0.95]} />
        {fabric}
      </mesh>
      <mesh position={[1.03, 0.69, 0]}>
        <boxGeometry args={[0.24, 0.42, 0.95]} />
        {fabric}
      </mesh>

      {/* Сиденья */}
      <mesh position={[-0.55, 0.56, 0.03]}>
        <boxGeometry args={[1.04, 0.16, 0.82]} />
        {fabric}
      </mesh>
      <mesh position={[0.55, 0.56, 0.03]}>
        <boxGeometry args={[1.04, 0.16, 0.82]} />
        {fabric}
      </mesh>

      {/* Спинные подушки, слегка откинуты назад */}
      <mesh position={[-0.55, 0.87, -0.2]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[1.04, 0.46, 0.16]} />
        {fabric}
      </mesh>
      <mesh position={[0.55, 0.87, -0.2]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[1.04, 0.46, 0.16]} />
        {fabric}
      </mesh>

      {/* Акцентная подушка у левого подлокотника */}
      <mesh position={[-0.72, 0.78, 0.08]} rotation={[0.12, 0.25, -0.22]}>
        <boxGeometry args={[0.34, 0.34, 0.12]} />
        <meshStandardMaterial color={CLAY} roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Торшер: бронзовая стойка, тёплый свет из-под тканевого абажура */
function FloorLamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Основание */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.14, 0.17, 0.04, 32]} />
        <meshStandardMaterial color={BRONZE} roughness={0.45} metalness={0.6} />
      </mesh>
      {/* Стойка */}
      <mesh position={[0, 0.87, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.66, 12]} />
        <meshStandardMaterial color={BRONZE} roughness={0.45} metalness={0.6} />
      </mesh>
      {/* Лампочка */}
      <mesh position={[0, 1.66, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color="#fff2dd"
          emissive={GLOW}
          emissiveIntensity={2.4}
        />
      </mesh>
      {/* Абажур: открытый усечённый конус, светится изнутри */}
      <mesh position={[0, 1.74, 0]}>
        <cylinderGeometry args={[0.13, 0.2, 0.3, 32, 1, true]} />
        <meshStandardMaterial
          color={SHADE}
          roughness={0.9}
          emissive={GLOW}
          emissiveIntensity={0.35}
          side={DoubleSide}
        />
      </mesh>
      {/* Тёплый локальный свет */}
      <pointLight
        position={[0, 1.62, 0]}
        intensity={3.5}
        distance={5}
        decay={2}
        color={GLOW}
      />
    </group>
  );
}

/**
 * 3D-сценка гостиной: диван в центре, тумбочка с вазой и цветком справа,
 * торшер слева у дивана. Всё стоит на полу (y=0).
 */
function StillLife({ still }: { still: boolean }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!still && group.current) group.current.rotation.y += delta * 0.08;
  });

  return (
    <Float
      speed={still ? 0 : 1}
      rotationIntensity={still ? 0 : 0.1}
      floatIntensity={still ? 0 : 0.25}
    >
      <group ref={group} position={[0, FLOOR_Y, 0]} rotation={[0, -0.3, 0]}>
        {/* Диван в центре */}
        <Sofa position={[0, 0, -0.5]} />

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

        {/* Торшер слева, вплотную к дивану */}
        <FloorLamp position={[-1.62, 0, 0.3]} />
      </group>
    </Float>
  );
}

export default function SofaScene() {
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
        camera={CAMERA}
        dpr={DPR}
        gl={GL}
        aria-hidden="true"
        style={CANVAS_STYLE}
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
