import { SHAPE_LIST } from '../data/shapes'
import SHAPE_ICONS from './ShapeIcons'

export default function ShapeSelector({ selectedShape, onSelect }) {
  return (
    <section id="shapes" style={{ padding:'80px 0', background:'linear-gradient(180deg, transparent, rgba(59,130,246,0.02), transparent)' }}>
      <div className="section-padding" style={{ maxWidth:'1200px', margin:'0 auto' }}>

        <div style={{ textAlign:'center', marginBottom:'48px' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'50px', padding:'6px 18px', marginBottom:'16px' }}>
            <span style={{ fontSize:'11px', color:'#60a5fa', fontWeight:700, textTransform:'uppercase', letterSpacing:'1.5px' }}>Pilih Materi</span>
          </div>
          <h2 style={{ fontSize:'clamp(1.8rem, 4vw, 2.8rem)', fontWeight:800, marginBottom:'12px' }}>
            <span className="gradient-text">Jelajahi Bangun Ruang</span>
          </h2>
          <p style={{ color:'rgba(255,255,255,0.4)', maxWidth:'500px', margin:'0 auto', fontSize:'15px' }}>
            Pilih salah satu bangun ruang untuk mulai belajar
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'14px' }} className="shape-grid">
          {SHAPE_LIST.map(shape => {
            const isActive = selectedShape === shape.id
            const IconComp = SHAPE_ICONS[shape.id]
            return (
              <button key={shape.id} onClick={() => onSelect(shape.id)}
                style={{
                  padding:'24px 12px', cursor:'pointer', transition:'all 0.3s',
                  display:'flex', flexDirection:'column', alignItems:'center', gap:'12px',
                  textAlign:'center', borderRadius:'16px',
                  border: isActive ? '1px solid rgba(59,130,246,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  background: isActive ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
                  boxShadow: isActive ? '0 8px 25px rgba(59,130,246,0.2)' : 'none',
                }}
                onMouseEnter={e => { if(!isActive) { e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.3)' }}}
                onMouseLeave={e => { if(!isActive) { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}}
              >
                {IconComp && <IconComp size={44} color={isActive ? '#60a5fa' : shape.color} />}
                <span style={{ fontSize:'13px', fontWeight:700, color: isActive ? '#60a5fa' : 'rgba(255,255,255,0.7)' }}>{shape.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .shape-grid { grid-template-columns: repeat(4, 1fr) !important; gap: 10px !important; } }
        @media (max-width: 640px) { .shape-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 8px !important; } .shape-grid button { padding: 16px 8px !important; } }
      `}</style>
    </section>
  )
}