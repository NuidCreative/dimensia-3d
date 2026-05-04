export default function Footer() {
  return (
    <footer id="about" style={{ padding:'80px 0 40px', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
      <div className="section-padding" style={{ maxWidth:'1200px', margin:'0 auto' }}>

        <div style={{ textAlign:'center', marginBottom:'48px' }}>
          <h2 style={{ fontSize:'clamp(1.8rem, 3vw, 2.5rem)', fontWeight:800, marginBottom:'12px' }}>
            <span className="gradient-text">Tentang Aplikasi</span>
          </h2>
          <p style={{ color:'rgba(255,255,255,0.4)', maxWidth:'500px', margin:'0 auto', fontSize:'14px' }}>
            Platform pembelajaran geometri bangun ruang berbasis web 3D interaktif
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'20px', marginBottom:'64px' }} className="about-grid">
          {[
            { icon:'🎯', title:'Interaktif', desc:'Visualisasi 3D yang bisa diputar, dizoom, dan dieksplorasi langsung' },
            { icon:'🧮', title:'Kalkulator Rumus', desc:'Hitung volume, luas permukaan, dan rumus geometri otomatis' },
            { icon:'📱', title:'Responsif', desc:'Tampilan optimal di HP, tablet, maupun komputer' },
          ].map((item, i) => (
            <div key={i} className="glass" style={{ padding:'36px 28px', textAlign:'center', transition:'all 0.3s', cursor:'default' }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.transform='translateY(-6px)' }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.transform='translateY(0)' }}>
              <div style={{ fontSize:'44px', marginBottom:'18px' }}>{item.icon}</div>
              <h3 style={{ fontWeight:700, color:'#fff', marginBottom:'10px', fontSize:'18px' }}>{item.title}</h3>
              <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.4)', lineHeight:1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign:'center' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', marginBottom:'16px' }}>
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="DIMENSIA-3D Logo"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 12px rgba(59,130,246,0.3))',
              }}
            />
            <span className="gradient-text" style={{ fontWeight:800, fontSize:'16px' }}>DIMENSIA-3D</span>
          </div>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.2)' }}>© 2025 DIMENSIA-3D. Media Pembelajaran Interaktif Bangun Ruang Berbasis Web 3D.</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}