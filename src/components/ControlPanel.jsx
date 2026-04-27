import SHAPE_ICONS from './ShapeIcons'

export default function ControlPanel({ shape, color, onColorChange, onReset }) {
  const IconComp = SHAPE_ICONS[shape.id]
  return (
    <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:'16px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
        <span style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', fontWeight:500 }}>Warna:</span>
        <input type="color" value={color} onChange={(e)=>onColorChange(e.target.value)}
          style={{ width:'42px', height:'42px', borderRadius:'50%', cursor:'pointer', border:'3px solid rgba(255,255,255,0.15)', background:'transparent' }} />
        <div style={{ width:'28px', height:'28px', borderRadius:'8px', border:'1px solid rgba(255,255,255,0.1)', backgroundColor:color, transition:'background-color 0.3s' }} />
      </div>
      <button onClick={onReset}
        style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.6)', fontSize:'13px', fontWeight:500, borderRadius:'12px', padding:'10px 18px', cursor:'pointer', transition:'all 0.3s', display:'flex', alignItems:'center', gap:'8px' }}
        onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.1)';e.currentTarget.style.color='#fff'}}
        onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='rgba(255,255,255,0.6)'}}
      >🔄 Reset</button>
      <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:'10px' }}>
        {IconComp && <IconComp size={32} color={color} />}
        <span style={{ fontSize:'15px', fontWeight:700, color:'rgba(255,255,255,0.85)' }}>{shape.name}</span>
      </div>
    </div>
  )
}