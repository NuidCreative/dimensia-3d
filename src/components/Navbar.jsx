import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    { label: 'Beranda', target: 'hero' },
    { label: 'Materi', target: 'shapes' },
    { label: 'Belajar', target: 'learn' },
    { label: 'Latihan', target: 'practice' },
    { label: 'Tentang', target: 'about' },
  ]

  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:50,
      transition:'all 0.5s',
      background: scrolled ? 'rgba(6,11,24,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
    }}>
      <div className="section-padding" style={{ maxWidth:'1200px', margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:'64px' }}>

          {/* Logo */}
          <button onClick={() => scrollTo('hero')} style={{ display:'flex', alignItems:'center', gap:'10px', background:'none', border:'none', cursor:'pointer' }}>
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="DIMENSIA-3D Logo"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 15px rgba(59,130,246,0.3))',
              }}
            />
            <span className="gradient-text nav-logo-text" style={{ fontSize:'17px', fontWeight:800 }}>DIMENSIA-3D</span>
          </button>

          {/* Desktop Links */}
          <div className="nav-desktop" style={{ display:'flex', alignItems:'center', gap:'4px' }}>
            {links.map(l => (
              <button key={l.target} onClick={() => scrollTo(l.target)} style={{
                padding:'8px 18px', fontSize:'14px', fontWeight:500,
                color:'rgba(255,255,255,0.6)', background:'none', border:'none',
                borderRadius:'10px', cursor:'pointer', transition:'all 0.3s',
              }}
              onMouseEnter={e => { e.target.style.color='#fff'; e.target.style.background='rgba(255,255,255,0.06)' }}
              onMouseLeave={e => { e.target.style.color='rgba(255,255,255,0.6)'; e.target.style.background='none' }}
              >{l.label}</button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} style={{
            display:'none', width:'44px', height:'44px', flexDirection:'column',
            alignItems:'center', justifyContent:'center', gap:'6px',
            background:'none', border:'none', cursor:'pointer',
          }}>
            <span style={{ display:'block', width:'20px', height:'2px', background:'rgba(255,255,255,0.8)', transition:'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(2.5px,2.5px)' : 'none' }} />
            <span style={{ display:'block', width:'20px', height:'2px', background:'rgba(255,255,255,0.8)', transition:'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display:'block', width:'20px', height:'2px', background:'rgba(255,255,255,0.8)', transition:'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(2.5px,-2.5px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="nav-mobile-menu" style={{ overflow:'hidden', transition:'all 0.4s', maxHeight: menuOpen ? '350px' : '0', opacity: menuOpen ? 1 : 0, paddingBottom: menuOpen ? '16px' : '0' }}>
          <div className="glass" style={{ padding:'8px' }}>
            {links.map(l => (
              <button key={l.target} onClick={() => scrollTo(l.target)} style={{
                width:'100%', textAlign:'left', padding:'14px 18px', fontSize:'14px',
                color:'rgba(255,255,255,0.6)', background:'none', border:'none',
                borderRadius:'12px', cursor:'pointer', transition:'all 0.3s', display:'block',
              }}
              onMouseEnter={e => { e.target.style.color='#fff'; e.target.style.background='rgba(255,255,255,0.06)' }}
              onMouseLeave={e => { e.target.style.color='rgba(255,255,255,0.6)'; e.target.style.background='none' }}
              >{l.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        .nav-desktop { display: flex !important; }
        .nav-hamburger { display: none !important; }
        .nav-mobile-menu { display: none !important; }

        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
          .nav-mobile-menu { display: block !important; }
          .nav-logo-text { display: none !important; }
        }
      `}</style>
    </nav>
  )
}