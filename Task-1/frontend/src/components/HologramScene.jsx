import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, OrbitControls, Stars } from '@react-three/drei';

function RobotCore() {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    state.scene.rotation.y = Math.sin(t * 0.25) * 0.12;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.65}>
      <group scale={1.12} position={[0, -0.2, 0]}>
        <mesh position={[0, 1.25, 0]}>
          <sphereGeometry args={[0.52, 64, 64]} />
          <MeshTransmissionMaterial color="#00F5FF" roughness={0.2} thickness={0.8} transmission={0.55} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <capsuleGeometry args={[0.58, 1.15, 16, 48]} />
          <meshStandardMaterial color="#121827" metalness={0.92} roughness={0.16} emissive="#0099FF" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0.28, 0.61]}>
          <torusGeometry args={[0.29, 0.018, 12, 96]} />
          <meshStandardMaterial color="#00F5FF" emissive="#00F5FF" emissiveIntensity={2.3} />
        </mesh>
        <mesh position={[-0.58, 0.37, 0]} rotation={[0, 0, -0.28]}>
          <capsuleGeometry args={[0.12, 0.95, 8, 24]} />
          <meshStandardMaterial color="#101622" metalness={0.9} roughness={0.2} emissive="#7B2EFF" emissiveIntensity={0.18} />
        </mesh>
        <mesh position={[0.58, 0.37, 0]} rotation={[0, 0, 0.28]}>
          <capsuleGeometry args={[0.12, 0.95, 8, 24]} />
          <meshStandardMaterial color="#101622" metalness={0.9} roughness={0.2} emissive="#7B2EFF" emissiveIntensity={0.18} />
        </mesh>
        {[0, 0.55, 1.1].map((y, i) => (
          <mesh key={y} rotation={[Math.PI / 2, 0, i * 0.65]} position={[0, y, 0]}>
            <torusGeometry args={[1.2 + i * 0.28, 0.01, 8, 128]} />
            <meshStandardMaterial color={i % 2 ? '#FF00E5' : '#00F5FF'} emissive={i % 2 ? '#FF00E5' : '#00F5FF'} emissiveIntensity={1.35} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function HologramScene() {
  return (
    <Canvas camera={{ position: [0, 1.2, 4.4], fov: 45 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 2]} intensity={4} color="#00F5FF" />
      <pointLight position={[-3, 1, 2]} intensity={2.2} color="#FF00E5" />
      <Stars radius={70} depth={30} count={1400} factor={2.6} fade speed={1} />
      <RobotCore />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  );
}

export default HologramScene;
