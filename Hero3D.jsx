import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text } from '@react-three/drei';

function Poster({ movie, angle, radius, onPick }) {
  const [hover, setHover] = useState(false);
  const ref = useRef();
  useFrame(() => {
    const s = hover ? 1.15 : 1;
    ref.current.scale.lerp({ x: s, y: s, z: s }, 0.1);
  });
  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <Float speed={2} floatIntensity={0.6}>
        <group ref={ref}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
          onClick={() => onPick(movie)}>
          <mesh>
            <boxGeometry args={[1.6, 2.4, 0.12]} />
            <meshStandardMaterial color={movie.color} metalness={0.4} roughness={0.3}
              emissive={movie.color} emissiveIntensity={hover ? 0.9 : 0.25} />
          </mesh>
          <Text position={[0, -0.6, 0.08]} fontSize={0.2} maxWidth={1.3} textAlign="center" color="white">
            {movie.title}
          </Text>
        </group>
      </Float>
    </group>
  );
}

function Ring({ movies, onPick }) {
  const g = useRef();
  useFrame((_, d) => { g.current.rotation.y += d * 0.25; });
  return (
    <group ref={g}>
      {movies.map((m, i) => (
        <Poster key={m._id} movie={m} angle={(i / movies.length) * Math.PI * 2} radius={4.2} onPick={onPick} />
      ))}
    </group>
  );
}

export default function Hero3D({ movies, onPick }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 9], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 5, 5]} intensity={80} />
      <Stars radius={60} depth={40} count={2500} factor={4} fade speed={1} />
      <Ring movies={movies} onPick={onPick} />
    </Canvas>
  );
}
