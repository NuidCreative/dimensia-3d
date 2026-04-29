import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, ContactShadows, Line } from '@react-three/drei'
import * as THREE from 'three'

/* ============================================
   HELPER: Garis bantu (diagonal, diameter, dll)
   ============================================ */
function HelperLine({ points, color = '#fbbf24', lineWidth = 3, dashed = false }) {
  return (
    <Line
      points={points}
      color={color}
      lineWidth={lineWidth}
      dashed={dashed}
      dashScale={5}
      dashSize={0.3}
      dashOffset={0}
    />
  )
}

function HelperPoint({ position, color = '#fbbf24', size = 0.08 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

/* ============================================
   KUBUS
   ============================================ */
function Kubus({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isWireframe = vis === 'wireframe'
  const isSurface = vis === 'surface'
  const isDiagonal = vis === 'diagonal'
  const isSolid = vis === 'solid'

  return (
    <group ref={ref}>
      {/* Main shape */}
      <mesh castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : isDiagonal ? 0.15 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Edges - tampil di semua mode kecuali solid */}
      {!isSolid && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(2.005, 2.005, 2.005)]} />
          <lineBasicMaterial color={isWireframe ? color : '#60a5fa'} transparent opacity={isWireframe ? 1 : 0.6} />
        </lineSegments>
      )}

      {/* Surface highlight - nampilin sisi-sisi dengan warna berbeda */}
      {isSurface && (
        <mesh>
          <boxGeometry args={[2.01, 2.01, 2.01]} />
          <meshStandardMaterial
            color="#60a5fa"
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Diagonal Ruang: garis dari sudut ke sudut berlawanan */}
      {isDiagonal && (
        <>
          <HelperLine points={[[-1, -1, -1], [1, 1, 1]]} color="#fbbf24" lineWidth={4} />
          <HelperLine points={[[-1, -1, 1], [1, 1, -1]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[-1, 1, -1], [1, -1, 1]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[1, -1, -1], [-1, 1, 1]]} color="#f97316" lineWidth={2} dashed />
          <HelperPoint position={[-1, -1, -1]} color="#fbbf24" />
          <HelperPoint position={[1, 1, 1]} color="#fbbf24" />
        </>
      )}

      {/* Wireframe mode: titik sudut */}
      {isWireframe && (
        <>
          {[[-1,-1,-1],[-1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1],[1,-1,1],[1,1,-1],[1,1,1]].map((pos, i) => (
            <HelperPoint key={i} position={pos} color={color} size={0.06} />
          ))}
        </>
      )}
    </group>
  )
}

/* ============================================
   BALOK
   ============================================ */
function Balok({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isWireframe = vis === 'wireframe'
  const isSurface = vis === 'surface'
  const isDiagonal = vis === 'diagonal'
  const isSolid = vis === 'solid'

  const p = 3, l = 2, t = 1.6
  const hp = p/2, hl = l/2, ht = t/2

  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[p, t, l]} />
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : isDiagonal ? 0.15 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isSolid && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(p + 0.005, t + 0.005, l + 0.005)]} />
          <lineBasicMaterial color={isWireframe ? color : '#60a5fa'} transparent opacity={isWireframe ? 1 : 0.6} />
        </lineSegments>
      )}

      {isSurface && (
        <mesh>
          <boxGeometry args={[p + 0.01, t + 0.01, l + 0.01]} />
          <meshStandardMaterial color="#60a5fa" transparent opacity={0.15} side={THREE.DoubleSide} />
        </mesh>
      )}

      {isDiagonal && (
        <>
          <HelperLine points={[[-hp, -ht, -hl], [hp, ht, hl]]} color="#fbbf24" lineWidth={4} />
          <HelperLine points={[[-hp, -ht, hl], [hp, ht, -hl]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[-hp, ht, -hl], [hp, -ht, hl]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[hp, -ht, -hl], [-hp, ht, hl]]} color="#f97316" lineWidth={2} dashed />
          <HelperPoint position={[-hp, -ht, -hl]} color="#fbbf24" />
          <HelperPoint position={[hp, ht, hl]} color="#fbbf24" />
        </>
      )}

      {isWireframe && (
        <>
          {[[-hp,-ht,-hl],[-hp,-ht,hl],[-hp,ht,-hl],[-hp,ht,hl],[hp,-ht,-hl],[hp,-ht,hl],[hp,ht,-hl],[hp,ht,hl]].map((pos, i) => (
            <HelperPoint key={i} position={pos} color={color} size={0.06} />
          ))}
        </>
      )}
    </group>
  )
}

/* ============================================
   BOLA
   ============================================ */
function Bola({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.004 })

  const isSolid = vis === 'solid'
  const isSurface = vis === 'surface'
  const isWireframe = vis === 'wireframe'
  const isDiagonal = vis === 'diagonal'
  const r = 1.5

  return (
    <group ref={ref}>
      <mesh castShadow>
        <sphereGeometry args={[r, 64, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.25}
          roughness={0.15}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : isDiagonal ? 0.15 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Wireframe overlay */}
      {(isWireframe || isSurface) && (
        <mesh>
          <sphereGeometry args={[r + 0.005, 24, 24]} />
          <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={isWireframe ? 0.8 : 0.3} />
        </mesh>
      )}

      {/* Diameter line */}
      {isDiagonal && (
        <>
          {/* Garis diameter horizontal (utama) */}
          <HelperLine points={[[-r, 0, 0], [r, 0, 0]]} color="#fbbf24" lineWidth={4} />
          {/* Titik pusat */}
          <HelperPoint position={[0, 0, 0]} color="#ef4444" size={0.08} />
          {/* Titik ujung diameter */}
          <HelperPoint position={[-r, 0, 0]} color="#fbbf24" />
          <HelperPoint position={[r, 0, 0]} color="#fbbf24" />
          {/* Garis jari-jari vertikal (bantu) */}
          <HelperLine points={[[0, 0, 0], [0, r, 0]]} color="#f97316" lineWidth={2} dashed />
          <HelperPoint position={[0, r, 0]} color="#f97316" />
          {/* Lingkaran bantu ekuator */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r - 0.01, r + 0.01, 64]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.3} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}

      {/* Surface: lingkaran-lingkaran bantu */}
      {isSurface && (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r - 0.01, r + 0.01, 64]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.4} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[0, 0, 0]}>
            <ringGeometry args={[r - 0.01, r + 0.01, 64]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.3} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
    </group>
  )
}

/* ============================================
   TABUNG
   ============================================ */
function Tabung({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isSolid = vis === 'solid'
  const isSurface = vis === 'surface'
  const isWireframe = vis === 'wireframe'
  const r = 1.2, h = 2.5

  return (
    <group ref={ref}>
      <mesh castShadow>
        <cylinderGeometry args={[r, r, h, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isSolid && (
        <lineSegments>
          <edgesGeometry args={[new THREE.CylinderGeometry(r, r, h, 32)]} />
          <lineBasicMaterial color={isWireframe ? color : '#60a5fa'} transparent opacity={isWireframe ? 1 : 0.5} />
        </lineSegments>
      )}

      {/* Surface: highlight alas dan tutup */}
      {isSurface && (
        <>
          <mesh position={[0, h / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[r, 64]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.25} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -h / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[r, 64]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.25} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}

      {/* Wireframe: garis tinggi */}
      {isWireframe && (
        <>
          <HelperLine points={[[0, h / 2, 0], [0, -h / 2, 0]]} color="#fbbf24" lineWidth={2} dashed />
          <HelperPoint position={[0, h / 2, 0]} color="#fbbf24" />
          <HelperPoint position={[0, -h / 2, 0]} color="#fbbf24" />
        </>
      )}
    </group>
  )
}

/* ============================================
   KERUCUT
   ============================================ */
function Kerucut({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isSolid = vis === 'solid'
  const isSurface = vis === 'surface'
  const isWireframe = vis === 'wireframe'
  const isDiagonal = vis === 'diagonal'
  const r = 1.3, h = 2.5

  return (
    <group ref={ref}>
      <mesh castShadow>
        <coneGeometry args={[r, h, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : isDiagonal ? 0.15 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isSolid && (
        <lineSegments>
          <edgesGeometry args={[new THREE.ConeGeometry(r, h, 32)]} />
          <lineBasicMaterial color={isWireframe ? color : '#60a5fa'} transparent opacity={isWireframe ? 1 : 0.5} />
        </lineSegments>
      )}

      {/* Surface: highlight alas */}
      {isSurface && (
        <mesh position={[0, -h / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r, 64]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Garis pelukis */}
      {isDiagonal && (
        <>
          {/* Garis pelukis utama (depan) */}
          <HelperLine points={[[0, h / 2, 0], [r, -h / 2, 0]]} color="#fbbf24" lineWidth={4} />
          {/* Garis pelukis lain */}
          <HelperLine points={[[0, h / 2, 0], [-r, -h / 2, 0]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[0, h / 2, 0], [0, -h / 2, r]]} color="#f97316" lineWidth={2} dashed />
          <HelperLine points={[[0, h / 2, 0], [0, -h / 2, -r]]} color="#f97316" lineWidth={2} dashed />
          {/* Garis tinggi */}
          <HelperLine points={[[0, h / 2, 0], [0, -h / 2, 0]]} color="#ef4444" lineWidth={2} dashed />
          {/* Garis jari-jari alas */}
          <HelperLine points={[[0, -h / 2, 0], [r, -h / 2, 0]]} color="#22d3ee" lineWidth={2} />
          {/* Titik-titik */}
          <HelperPoint position={[0, h / 2, 0]} color="#fbbf24" />
          <HelperPoint position={[r, -h / 2, 0]} color="#fbbf24" />
          <HelperPoint position={[0, -h / 2, 0]} color="#ef4444" size={0.06} />
        </>
      )}

      {isWireframe && (
        <>
          <HelperLine points={[[0, h / 2, 0], [0, -h / 2, 0]]} color="#fbbf24" lineWidth={2} dashed />
          <HelperPoint position={[0, h / 2, 0]} color="#fbbf24" />
          <HelperPoint position={[0, -h / 2, 0]} color="#fbbf24" />
        </>
      )}
    </group>
  )
}

/* ============================================
   LIMAS SEGI EMPAT
   ============================================ */
function Limas({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isSolid = vis === 'solid'
  const isSurface = vis === 'surface'
  const isWireframe = vis === 'wireframe'

  const s = 1.2
  const h = 2

  const vertices = [
    [-s, 0, -s], // 0: kiri depan
    [s, 0, -s],  // 1: kanan depan
    [s, 0, s],   // 2: kanan belakang
    [-s, 0, s],  // 3: kiri belakang
    [0, h, 0],   // 4: puncak
  ]

  const faces = [
    0, 1, 2, 0, 2, 3,       // alas
    0, 1, 4, 1, 2, 4,       // sisi tegak
    2, 3, 4, 3, 0, 4,
  ]

  const positions = useMemo(() => {
    const arr = []
    faces.forEach(i => arr.push(...vertices[i]))
    return new Float32Array(arr)
  }, [])

  // Edges manual
  const edges = [
    [vertices[0], vertices[1]], [vertices[1], vertices[2]],
    [vertices[2], vertices[3]], [vertices[3], vertices[0]],
    [vertices[0], vertices[4]], [vertices[1], vertices[4]],
    [vertices[2], vertices[4]], [vertices[3], vertices[4]],
  ]

  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      <mesh castShadow>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Edges */}
      {!isSolid && edges.map((edge, i) => (
        <HelperLine key={i} points={edge} color={isWireframe ? color : '#60a5fa'} lineWidth={isWireframe ? 2 : 1.5} />
      ))}

      {/* Surface: highlight sisi tegak */}
      {isSurface && edges.map((edge, i) => (
        <HelperLine key={`s-${i}`} points={edge} color="#60a5fa" lineWidth={2} />
      ))}

      {/* Titik sudut di wireframe */}
      {isWireframe && vertices.map((v, i) => (
        <HelperPoint key={i} position={v} color={color} size={0.06} />
      ))}
    </group>
  )
}

/* ============================================
   PRISMA SEGITIGA
   ============================================ */
function Prisma({ vis, color }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.003 })

  const isSolid = vis === 'solid'
  const isSurface = vis === 'surface'
  const isWireframe = vis === 'wireframe'

  const geo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-1.2, -0.8)
    shape.lineTo(1.2, -0.8)
    shape.lineTo(0, 1)
    shape.lineTo(-1.2, -0.8)
    return new THREE.ExtrudeGeometry(shape, { depth: 2, bevelEnabled: false })
  }, [])

  // Vertices prisma
  const verts = [
    [-1.2, -0.8, -1], [1.2, -0.8, -1], [0, 1, -1],
    [-1.2, -0.8, 1], [1.2, -0.8, 1], [0, 1, 1],
  ]

  const edges = [
    [verts[0], verts[1]], [verts[1], verts[2]], [verts[2], verts[0]],
    [verts[3], verts[4]], [verts[4], verts[5]], [verts[5], verts[3]],
    [verts[0], verts[3]], [verts[1], verts[4]], [verts[2], verts[5]],
  ]

  return (
    <group ref={ref}>
      <mesh castShadow geometry={geo} position={[0, 0, -1]}>
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
          transparent={!isSolid}
          opacity={isSolid ? 1 : isSurface ? 0.3 : 0}
          wireframe={isWireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isSolid && edges.map((edge, i) => (
        <HelperLine key={i} points={edge} color={isWireframe ? color : '#60a5fa'} lineWidth={isWireframe ? 2 : 1.5} />
      ))}

      {isWireframe && verts.map((v, i) => (
        <HelperPoint key={i} position={v} color={color} size={0.06} />
      ))}
    </group>
  )
}

/* ============================================
   SHAPE MAP & CANVAS
   ============================================ */
const SHAPE_MAP = {
  kubus: Kubus,
  balok: Balok,
  bola: Bola,
  tabung: Tabung,
  kerucut: Kerucut,
  limas: Limas,
  prisma: Prisma,
}

export default function Canvas3D({ shapeId = 'kubus', visualization = 'solid', color = '#3b82f6' }) {
  const ShapeComp = SHAPE_MAP[shapeId] || Kubus
  return (
    <div className="w-full h-full relative" style={{ minHeight: '280px' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#060b18] via-[#0c1529] to-[#080e1e] z-0 rounded-xl" />
      <div className="absolute inset-0 z-0 opacity-[0.03] rounded-xl" style={{
        backgroundImage: 'linear-gradient(rgba(96,165,250,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(96,165,250,.5) 1px,transparent 1px)',
        backgroundSize: '40px 40px',
      }} />
      <Canvas
        shadows
        camera={{ position: [4, 3, 5], fov: 45 }}
        dpr={[1, 2]}
        style={{ position: 'relative', zIndex: 1 }}
        gl={{ antialias: true, alpha: true }}
      >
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