import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const BurgerModel = () => {
  const burgerRef = useRef();

  useFrame(() => {
    if (!burgerRef.current) return;

    burgerRef.current.rotation.y += 0.005;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      <group ref={burgerRef}>
        {/* Top Bun */}
        <mesh position={[0, 1.7, 0]}>
          <cylinderGeometry args={[1.7, 1.7, 0.8, 64]} />
          <meshStandardMaterial color="#f7b267" />
        </mesh>

        {/* Lettuce */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.2, 0.12, 2.2]} />
          <meshStandardMaterial color="#6cff7d" />
        </mesh>

        {/* Cheese */}
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[2, 0.12, 2]} />
          <meshStandardMaterial color="#ffd93d" />
        </mesh>

        {/* Patty */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.7, 64]} />
          <meshStandardMaterial color="#4d2d18" />
        </mesh>

        {/* Tomato */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.15, 64]} />
          <meshStandardMaterial color="#ff4d4d" />
        </mesh>

        {/* Bottom Bun */}
        <mesh position={[0, -1.2, 0]}>
          <cylinderGeometry args={[1.7, 1.7, 0.6, 64]} />
          <meshStandardMaterial color="#e8a04f" />
        </mesh>
      </group>
    </Float>
  );
};

export default BurgerModel;
