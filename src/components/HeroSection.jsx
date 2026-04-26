import Canvas3D from './Canvas3D'

export default function HeroSection() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '100px',
      paddingBottom: '40px',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #060b18 0%, #0c1a35 50%, #060b18 100%)',
    }}>
      {/* Background orbs */}
      <div style={{ position:'absolute', width:'500px', height:'500px', background:'#2563eb', borderRadius:'50%', top:'-250px', left:'-200px', opacity:0.12, filter:'blur(120px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:'400px', height:'400px', background:'#06b6d4', borderRadius:'50%', bottom:'-200px', right:'-150px', opacity:0.12, filter:'blur(120px)', pointerEvents:'none' }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 40px',
        position: 'relative',
        zIndex: 2,
        width: '100%',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }} className="hero-grid">
          
          {/* LEFT - Text Content */}
          <div className="hero-left">
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50px', padding: '10px 22px', marginBottom: '32px',
            }}>
              <span style={{ width:'8px', height:'8px', background:'#60a5fa', borderRadius:'50%' }} />
              <span style={{ fontSize:'13px', color:'#93c5fd', fontWeight:500 }}>Platform Pembelajaran Interaktif</span>
            </div>

            {/* Title */}
            <h1 style={{ fontSize:'clamp(2.5rem, 5vw, 4.5rem)', fontWeight:900, lineHeight:1.08, marginBottom:'28px' }}>
              <span style={{ display:'block', color:'#ffffff' }}>DIMENSIA</span>
              <span className="gradient-text" style={{ display:'block' }}>3D</span>
            </h1>

            {/* Description */}
            <p style={{ fontSize:'17px', color:'rgba(255,255,255,0.42)', maxWidth:'480px', lineHeight:1.75, marginBottom:'36px' }}>
              Website pembelajaran interaktif berbasis visualisasi 3D untuk materi bangun ruang.
              Putar, zoom, dan eksplorasi setiap bentuk geometri untuk pemahaman mendalam.
            </p>

            {/* Buttons */}
            <div style={{ display:'flex', gap:'16px', flexWrap:'wrap', marginBottom:'48px' }}>
              <button onClick={() => scrollTo('learn')} className="btn-primary" style={{ padding:'16px 36px', fontSize:'16px', display:'flex', alignItems:'center', gap:'10px' }}>
                🚀 Mulai Belajar
              </button>
              <button onClick={() => scrollTo('shapes')} className="btn-outline" style={{ padding:'16px 36px', fontSize:'16px', display:'flex', alignItems:'center', gap:'10px' }}>
                📚 Pilih Materi
              </button>
            </div>

            {/* Stats */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'24px', maxWidth:'380px' }}>
              {[{n:'7',l:'Bangun Ruang'},{n:'3D',l:'Interaktif'},{n:'∞',l:'Perhitungan'}].map((s,i) => (
                <div key={i} style={{ textAlign:'center' }}>
                  <div className="gradient-text" style={{ fontSize:'2.2rem', fontWeight:900 }}>{s.n}</div>
                  <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', marginTop:'4px' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT - 3D Canvas */}
          <div className="hero-right">
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute', inset:'-20px', background:'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.15))', borderRadius:'28px', filter:'blur(40px)' }} />
              <div className="glass" style={{ position:'relative', padding:'12px' }}>
                <div style={{ height:'480px', borderRadius:'14px', overflow:'hidden' }}>
                  <Canvas3D shapeId="kubus" visualization="solid" color="#3b82f6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            text-align: center;
          }
          .hero-left { order: 2; }
          .hero-right { order: 1; }
          .hero-right > div > .glass > div {
            height: 350px !important;
          }
        }
        @media (max-width: 640px) {
          .hero-right > div > .glass > div {
            height: 280px !important;
          }
        }
      `}</style>
    </section>
  )
}