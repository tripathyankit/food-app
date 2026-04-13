import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";

function BoxModel() {
  return (
    <group rotation={[0.3, 0.6, 0]}>
      {/* BOX BASE */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 0.6, 3]} />
        <meshStandardMaterial color="#ff3c00" />
      </mesh>

      {/* LID */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3, 0.2, 3]} />
        <meshStandardMaterial color="#ff5a1f" />
      </mesh>

      {/* LOGO TEXT */}
      <Text
        position={[0, 0.62, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.4}
        color="white"
      >
        🍕 PIZZA KING
      </Text>
    </group>
  );
}

export default function PizzaBox() {
  return (
    <Canvas style={{ height: "400px" }}>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} />

      <BoxModel />
      <OrbitControls />
    </Canvas>
  );
}