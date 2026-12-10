"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { scrollBridge } from "@/lib/scroll";

const rimVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorld = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const rimFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    vec3 viewDirection = normalize(cameraPosition - vWorld);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDirection), 0.0), 3.0);
    vec3 color = mix(vec3(0.23, 0.51, 0.96), vec3(0.55, 0.36, 0.96), fresnel);
    gl_FragColor = vec4(color, fresnel * 0.28);
  }
`;

const glassVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    float wave = sin(position.x * 2.4 + uTime * 0.8) * sin(position.y * 2.1 - uTime * 0.55) * sin(position.z * 1.8 + uTime * 0.35);
    vec3 displaced = position + normal * wave * 0.075;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorld = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const glassFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(cameraPosition - vWorld);
    float facing = max(dot(normal, viewDirection), 0.0);
    float fresnel = pow(1.0 - facing, 2.1);
    float fresnelRed = pow(1.0 - max(dot(normalize(normal + vec3(0.12, 0.0, 0.0)), viewDirection), 0.0), 2.3);
    float fresnelBlue = pow(1.0 - max(dot(normalize(normal - vec3(0.1, 0.04, 0.0)), viewDirection), 0.0), 2.0);
    vec3 deep = vec3(0.03, 0.02, 0.07);
    vec3 violet = vec3(0.36, 0.18, 0.82);
    vec3 electric = vec3(0.45, 0.7, 1.0);
    vec3 color = mix(deep, violet, fresnel);
    color += vec3(fresnelRed * 0.22, 0.0, fresnelBlue * 0.55);
    vec3 lightDirection = normalize(vec3(0.35, 0.55, 1.0));
    vec3 halfVector = normalize(lightDirection + viewDirection);
    float specular = pow(max(dot(normal, halfVector), 0.0), 28.0);
    color += vec3(0.9, 0.93, 1.0) * specular;
    color += electric * pow(fresnel, 3.5);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function Sculpture({ quality }: { quality: "high" | "low" }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  const rimMaterial = useMemo(() => {
    const material = new THREE.ShaderMaterial({
      vertexShader: rimVertex,
      fragmentShader: rimFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    return material;
  }, []);

  const glassMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: glassVertex,
      fragmentShader: glassFragment,
      transparent: false,
      depthWrite: true,
      toneMapped: true,
    });
  }, []);

  useEffect(() => {
    return () => {
      rimMaterial.dispose();
      glassMaterial.dispose();
    };
  }, [rimMaterial, glassMaterial]);

  useFrame((state) => {
    const groupRef = group.current;
    if (!groupRef) return;
    const time = state.clock.elapsedTime;
    glassMaterial.uniforms.uTime.value = time;
    const motion = scrollBridge.reduce ? 0 : 1;
    groupRef.rotation.y = time * 0.14 * motion + scrollBridge.progress * Math.PI * 0.85 + scrollBridge.pointerX * 0.28;
    groupRef.rotation.x = Math.sin(time * 0.22) * 0.1 * motion + scrollBridge.pointerY * 0.12;
    groupRef.position.y = Math.sin(time * 0.65) * 0.07 * (motion ? 1 : 0.15);

    if (ringA.current) ringA.current.rotation.z = time * 0.18 * motion;
    if (ringB.current) ringB.current.rotation.x = time * 0.12 * motion;
  });

  return (
    <group ref={group} scale={quality === "high" ? 1.12 : 1.02}>
      <mesh renderOrder={2} material={glassMaterial}>
        <torusKnotGeometry args={[0.96, 0.3, quality === "high" ? 160 : 100, quality === "high" ? 18 : 12, 2, 3]} />
      </mesh>

      <mesh renderOrder={1}>
        <icosahedronGeometry args={[0.5, quality === "high" ? 20 : 10]} />
        <MeshDistortMaterial
          color="#12081c"
          emissive="#6d28d9"
          emissiveIntensity={0.55}
          roughness={0.22}
          metalness={0.45}
          speed={scrollBridge.reduce ? 0 : 1.4}
          factor={0.38}
        />
      </mesh>

      <mesh material={rimMaterial} renderOrder={3} scale={0.92}>
        <sphereGeometry args={[1.05, 24, 24]} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.15, 0.2, 0]}>
        <torusGeometry args={[1.78, 0.012, 16, 160]} />
        <meshStandardMaterial color="#f4f4f5" metalness={0.35} roughness={0.22} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, 0.8, Math.PI / 2.6]}>
        <torusGeometry args={[1.48, 0.008, 12, 140]} />
        <meshStandardMaterial color="#93c5fd" emissive="#3b82f6" emissiveIntensity={0.35} metalness={0.2} roughness={0.3} />
      </mesh>
    </group>
  );
}
