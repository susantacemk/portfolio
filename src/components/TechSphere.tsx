import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, TrackballControls, Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import React from 'react';

// ✅ Technologies List
const technologies = [
    { name: 'React', slug: 'react' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'Node.js', slug: 'nodedotjs' },
    { name: 'Tailwind', slug: 'tailwindcss' },
    { name: 'Vite', slug: 'vite' },
    { name: 'Three.js', slug: 'threedotjs' },
    { name: 'Framer Motion', slug: 'framer' },
    { name: 'JavaScript', slug: 'javascript' },
    { name: 'HTML5', slug: 'html5' },
    { name: 'CSS3', slug: 'css3' },
    { name: 'Git', slug: 'git' },
    { name: 'MongoDB', slug: 'mongodb' },
    { name: 'PostgreSQL', slug: 'postgresql' },
    { name: 'Next.js', slug: 'nextdotjs' },
    { name: 'Redux', slug: 'redux' },
    { name: 'Express', slug: 'express' },
    { name: 'Firebase', slug: 'firebase' },
    { name: 'AWS', slug: 'amazonwebservices' },
    { name: 'Docker', slug: 'docker' },
    { name: 'GraphQL', slug: 'graphql' }
];

// 🌐 Cloud of logos with Floating motion
function Cloud({ count = 20, radius = 20 }) {
    const words = useMemo<[THREE.Vector3, string][]>(() => {
        const temp: [THREE.Vector3, string][] = [];
        const phiSpan = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < count; i++) {
            const y = 1 - (i / (count - 1)) * 2;
            const radiusAtY = Math.sqrt(1 - y * y);
            const theta = phiSpan * i;
            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;
            temp.push([
                new THREE.Vector3(x * radius, y * radius, z * radius),
                technologies[i % technologies.length].slug
            ]);
        }
        return temp;
    }, [count, radius]);

    return words.map(([pos, slug], index) => (
        <Float
            key={index}
            speed={2}
            rotationIntensity={0.5}
            floatIntensity={1}
            position={[pos.x, pos.y, pos.z]}
        >
            <Suspense fallback={null}>
                <Logo slug={slug} />
            </Suspense>
        </Float>
    ));
}

// 🎨 Logo component
function Logo({ slug }: { slug: string }) {
    const ref = useRef<THREE.Mesh>(null!);
    const url = `/tech/${slug}.svg`;

    useFrame(({ camera }) => {
        if (ref.current) {
            ref.current.quaternion.copy(camera.quaternion);
        }
    });

    return (
        <Image
            ref={ref}
            url={url}
            transparent
            scale={[3, 3]}
            side={THREE.DoubleSide}
        />
    );
}

// ⚛️ Nucleus: A central geometric core
function Nucleus() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = t * 0.2;
            meshRef.current.rotation.y = t * 0.3;
        }
    });

    return (
        <group>
            {/* Background Aura (Energy Field) */}
            <mesh scale={2.5}>
                <sphereGeometry args={[12, 32, 32]} />
                <MeshDistortMaterial
                    color="#a2ea60"
                    speed={1.5}
                    distort={0.2}
                    radius={1}
                    transparent
                    opacity={0.03}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Inner Distorted Sphere */}
            <mesh ref={meshRef}>
                <sphereGeometry args={[8, 64, 64]} />
                <MeshDistortMaterial
                    color="#a2ea60"
                    speed={2}
                    distort={0.4}
                    radius={1}
                    emissive="#4d7c0f"
                    emissiveIntensity={0.5}
                />
            </mesh>
            {/* Outer Wireframe for "Modeling" look */}
            <mesh rotation={[Math.PI / 4, 0, 0]}>
                <sphereGeometry args={[8.5, 32, 32]} />
                <meshStandardMaterial
                    color="#bef264"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </mesh>
        </group>
    );
}

// 🛡️ Error Boundary
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
    state = { hasError: false };
    static getDerivedStateFromError() { return { hasError: true }; }
    render() {
        if (this.state.hasError) return <div className="flex items-center justify-center h-full text-foreground/40 text-sm italic">Failed to load interaction</div>;
        return this.props.children;
    }
}

// 🌌 TechSphere main component
export function TechSphere() {
    return (
        <div className="w-full h-[400px] md:h-[600px] relative group cursor-grab active:cursor-grabbing overflow-hidden">
            <ErrorBoundary>
                <Canvas
                    camera={{ position: [0, 0, 45], fov: 60 }}
                    dpr={[1, 2]}
                    gl={{ alpha: true }}
                    style={{ background: 'transparent' }}
                >
                    {/* No explicit background color = transparent canvas */}

                    {/* Lighting */}
                    <ambientLight intensity={0.5} />
                    <pointLight position={[20, 20, 20]} intensity={1.5} color="#bef264" />
                    <pointLight position={[-20, -20, -20]} intensity={1} color="#a2ea60" />
                    <spotLight position={[0, 40, 0]} angle={0.3} penumbra={1} intensity={2} color="#fff" />

                    <Suspense fallback={null}>
                        <SceneContent />
                    </Suspense>

                    <TrackballControls
                        noPan
                        noZoom
                        rotateSpeed={1.5}
                        dynamicDampingFactor={0.05}
                    />
                </Canvas>
            </ErrorBoundary>
        </div>
    );
}

// 🎬 Animated Scene Content
function SceneContent() {
    const groupRef = useRef<THREE.Group>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.1;
            groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Nucleus />
            <Cloud count={technologies.length} radius={22} />
            <Sparkles count={60} scale={40} size={1.2} speed={0.4} color="#bef264" />
        </group>
    );
}
