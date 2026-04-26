import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function Kubus({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : vis === 'diagonal' ? 0.2 : 0.8
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} />
      </mesh>
      {(vis === 'wireframe' || vis === 'surface') && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(2.01, 2.01, 2.01)]} />
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.7} />
        </lineSegments>
      )}
      {vis === 'diagonal' && <DiagLine points={[[-1,-1,-1],[1,1,1]]} />}
    </group>
  )
}

function Balok({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : vis === 'diagonal' ? 0.2 : 0.8
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[3, 1.6, 2]} />
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} />
      </mesh>
      {vis === 'diagonal' && <DiagLine points={[[-1.5,-0.8,-1],[1.5,0.8,1]]} />}
    </group>
  )
}

function Bola({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.004 })
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : vis === 'diagonal' ? 0.2 : 0.05
  return (
    <group ref={ref}>
      <mesh castShadow>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial color={color} metalness={0.25} roughness={0.15} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} />
      </mesh>
      {vis === 'wireframe' && (
        <mesh><sphereGeometry args={[1.5, 24, 24]} /><meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.5} /></mesh>
      )}
      {vis === 'diagonal' && <DiagLine points={[[-1.5,0,0],[1.5,0,0]]} />}
    </group>
  )
}

function Tabung({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : 0.05
  return (
    <group ref={ref}>
      <mesh castShadow>
        <cylinderGeometry args={[1.2, 1.2, 2.5, 64]} />
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} />
      </mesh>
    </group>
  )
}

function Kerucut({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : vis === 'diagonal' ? 0.2 : 0.05
  return (
    <group ref={ref}>
      <mesh castShadow>
        <coneGeometry args={[1.3, 2.5, 64]} />
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} />
      </mesh>
      {vis === 'diagonal' && <DiagLine points={[[0,1.25,0],[1.3,-1.25,0]]} />}
    </group>
  )
}

function Limas({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const positions = useMemo(() => {
    const s = 1.2, v = [[-s,0,-s],[s,0,-s],[s,0,s],[-s,0,s],[0,2,0]]
    const f = [0,1,2,0,2,3,0,1,4,1,2,4,2,3,4,3,0,4]
    const arr = []; f.forEach(i => arr.push(...v[i]))
    return new Float32Array(arr)
  }, [])
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : 0.1
  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      <mesh castShadow>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Prisma({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })
  const geo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-1.2, -0.8); shape.lineTo(1.2, -0.8); shape.lineTo(0, 1); shape.lineTo(-1.2, -0.8)
    return new THREE.ExtrudeGeometry(shape, { depth: 2, bevelEnabled: false })
  }, [])
  const opacity = vis === 'solid' ? 1 : vis === 'surface' ? 0.35 : 0.05
  return (
    <group ref={ref}>
      <mesh castShadow geometry={geo} position={[0, 0, -1]}>
        <meshStandardMaterial color={color} metalness={0.15} roughness={0.25} transparent={opacity < 1} opacity={opacity} wireframe={vis === 'wireframe'} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function DiagLine({ points }) {
  const pos = useMemo(() => new Float32Array(points.flat()), [points])
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={points.length} array={pos} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#fbbf24" linewidth={2} />
    </line>
  )
}

const SHAPE_MAP = { kubus: Kubus, balok: Balok, bola: Bola, tabung: Tabung, kerucut: Kerucut, limas: Limas, prisma: Prisma }

export default function Canvas3D({ shapeId = 'kubus', visualization = 'solid', color = '#3b82f6' }) {
  const ShapeComp = SHAPE_MAP[shapeId] || Kubus
  return (
    <div className="w-full h-full relative" style={{ minHeight: '280px' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#060b18] via-[#0c1529] to-[#080e1e] z-0 rounded-xl" />
      <div className="absolute inset-0 z-0 opacity-[0.03] rounded-xl" style={{
        backgroundImage: 'linear-gradient(rgba(96,165,250,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(96,165,250,.5) 1px,transparent 1px)',
        backgroundSize: '40px 40px',
      }} />
      <Canvas shadows camera={{ position: [4, 3, 5], fov: 45 }} dpr={[1, 2]} style={{ position: 'relative', zIndex: 1 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
          <directionalLight position={[-4, 4, -4]} intensity={0.3} />
          <pointLight position={[0, 5, 0]} intensity={0.4} color="#60a5fa" />
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
            <ShapeComp vis={visualization} color={color} />
          </Float>
          <ContactShadows position={[0, -2.3, 0]} opacity={0.3} scale={10} blur={2.5} far={4} />
          <OrbitControls enablePan={false} minDistance={3} maxDistance={12} enableDamping dampingFactor={0.05} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-3 left-3 z-10 bg-white/5 backdrop-blur border border-white/10 rounded-lg px-3 py-1.5 flex items-center gap-2">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-[11px] text-white/35">Drag rotasi • Scroll zoom</span>
      </div>
    </div>
  )
}