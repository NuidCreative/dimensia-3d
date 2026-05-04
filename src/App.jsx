import { useState } from 'react'
import SHAPES from './data/shapes'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ShapeSelector from './components/ShapeSelector'
import Canvas3D from './components/Canvas3D'
import ControlPanel from './components/ControlPanel'
import FormulaPanel from './components/FormulaPanel'
import QuickPractice from './components/QuickPractice'
import Footer from './components/Footer'

export default function App() {
  const [selectedShape, setSelectedShape] = useState('kubus')
  const [color, setColor] = useState('#3b82f6')
  const [activeFormula, setActiveFormula] = useState(null)

  const shape = SHAPES[selectedShape]
  const visualization = activeFormula?.visualType || 'solid'

  const handleSelectShape = (id) => {
    setSelectedShape(id)
    setColor(SHAPES[id].color)
    setActiveFormula(null)
  }

  const handleReset = () => {
    setColor(shape.color)
    setActiveFormula(null)
  }

  return (
    <div style={{ minHeight:'100vh' }}>
      <Navbar />
      <HeroSection />
      <ShapeSelector selectedShape={selectedShape} onSelect={handleSelectShape} />

      {/* LEARNING PANEL */}
      <section id="learn" style={{ paddingBottom:'80px' }}>
        <div className="section-padding" style={{ maxWidth:'1200px', margin:'0 auto' }}>

          <div style={{ textAlign:'center', marginBottom:'40px' }}>
            <h2 style={{ fontSize:'clamp(1.8rem, 4vw, 2.8rem)', fontWeight:800, marginBottom:'12px' }}>
              <span className="gradient-text">Panel Pembelajaran</span>
            </h2>
            <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'15px' }}>
              Eksplorasi 3D dan hitung rumus {shape.name}
            </p>
          </div>

          <div className="glass-strong" style={{ padding:'16px 20px', marginBottom:'24px' }}>
            <ControlPanel shape={shape} color={color} onColorChange={setColor} onReset={handleReset} />
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' }} className="learn-grid">
            <div className="glass" style={{ padding:'12px' }}>
              <div style={{ height:'500px', borderRadius:'12px', overflow:'hidden' }} className="learn-canvas">
                <Canvas3D shapeId={selectedShape} visualization={visualization} color={color} />
              </div>
            </div>
            <div className="glass learn-formula" style={{ padding:'28px', maxHeight:'530px', overflowY:'auto' }}>
              <FormulaPanel shape={shape} activeFormula={activeFormula} onFormulaChange={setActiveFormula} />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ height:'1px', background:'linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)', maxWidth:'600px', margin:'0 auto' }} />

      {/* LATIHAN SOAL */}
      <QuickPractice />

      {/* Divider */}
      <div style={{ height:'1px', background:'linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)', maxWidth:'600px', margin:'0 auto' }} />

      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .learn-grid { grid-template-columns: 1fr !important; }
          .learn-canvas { height: 350px !important; }
        }
        @media (max-width: 640px) {
          .learn-canvas { height: 280px !important; }
          .learn-formula { padding: 18px !important; max-height: none !important; }
        }
      `}</style>
    </div>
  )
}