import { useState } from 'react'

export default function FormulaPanel({ shape, activeFormula, onFormulaChange }) {
  const [inputs, setInputs] = useState({})
  const [result, setResult] = useState(null)
  const [activeTab, setActiveTab] = useState('rumus')

  const updateInput = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value.replace(/[^0-9.]/g, '') }))
    setResult(null)
  }

  const handleCalculate = () => {
    if (!activeFormula) { setResult({ error: true, message: 'Pilih rumus dulu!' }); return }
    const numVals = {}
    let valid = true
    shape.inputs.forEach(inp => {
      const num = parseFloat(inputs[inp.key])
      if (isNaN(num) || num <= 0) valid = false
      numVals[inp.key] = num
    })
    if (!valid) { setResult({ error: true, message: 'Isi semua nilai dengan angka positif!' }); return }
    try {
      const value = activeFormula.calculate(numVals)
      setResult({ error: false, value: parseFloat(value.toFixed(4)), name: activeFormula.name, unit: activeFormula.unit })
    } catch { setResult({ error: true, message: 'Terjadi kesalahan.' }) }
  }

  const handleReset = () => { setInputs({}); setResult(null); onFormulaChange(null) }

  const tabs = [
    { id: 'rumus', label: '🧮 Rumus & Hitung' },
    { id: 'unsur', label: '📐 Unsur-unsur' },
    { id: 'sifat', label: '📋 Sifat-sifat' },
  ]

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      
      {/* Tabs */}
      <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding:'10px 16px', fontSize:'12px', fontWeight:600, borderRadius:'10px',
            cursor:'pointer', transition:'all 0.3s',
            background: activeTab === tab.id ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
            color: activeTab === tab.id ? '#60a5fa' : 'rgba(255,255,255,0.5)',
            border: activeTab === tab.id ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.08)',
          }}>{tab.label}</button>
        ))}
      </div>

      {/* TAB: Rumus & Hitung */}
      {activeTab === 'rumus' && (
        <>
          <div>
            <h3 style={{ fontSize:'11px', fontWeight:700, color:'rgba(255,255,255,0.35)', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'12px' }}>Pilih Rumus</h3>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
              {shape.formulas.map(f => (
                <button key={f.id} onClick={() => onFormulaChange(f)} style={{
                  padding:'10px 16px', fontSize:'12px', fontWeight:600, borderRadius:'10px',
                  cursor:'pointer', transition:'all 0.3s',
                  background: activeFormula?.id === f.id ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
                  color: activeFormula?.id === f.id ? '#60a5fa' : 'rgba(255,255,255,0.6)',
                  border: activeFormula?.id === f.id ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.08)',
                }}>{f.name}</button>
              ))}
            </div>
          </div>

          {activeFormula && (
            <div style={{ background:'rgba(59,130,246,0.08)', border:'1px solid rgba(59,130,246,0.15)', borderRadius:'14px', padding:'18px' }}>
              <div style={{ fontFamily:'monospace', fontSize:'20px', fontWeight:700, color:'#60a5fa', marginBottom:'6px' }}>{activeFormula.formula}</div>
              <div style={{ fontSize:'13px', color:'rgba(255,255,255,0.45)', lineHeight:1.5 }}>{activeFormula.description}</div>
            </div>
          )}

          <div>
            <h3 style={{ fontSize:'11px', fontWeight:700, color:'rgba(255,255,255,0.35)', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'12px' }}>Masukkan Nilai</h3>
            <div style={{ display:'grid', gridTemplateColumns: shape.inputs.length > 1 ? '1fr 1fr' : '1fr', gap:'12px' }}>
              {shape.inputs.map(inp => (
                <div key={inp.key}>
                  <label style={{ display:'block', fontSize:'12px', fontWeight:600, color:'rgba(255,255,255,0.5)', marginBottom:'8px' }}>
                    {inp.label} <span style={{ color:'rgba(255,255,255,0.25)' }}>({inp.unit})</span>
                  </label>
                  <input type="number" placeholder={inp.placeholder} value={inputs[inp.key] || ''}
                    onChange={(e) => updateInput(inp.key, e.target.value)} className="input-field" />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display:'flex', gap:'12px' }}>
            <button onClick={handleCalculate} className="btn-primary" style={{ flex:1, padding:'14px', fontSize:'14px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}>🧮 Hitung</button>
            <button onClick={handleReset} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.5)', borderRadius:'14px', padding:'14px 22px', cursor:'pointer', fontSize:'16px' }}>↻</button>
          </div>

          {result && (
            <div style={{
              borderRadius:'16px', padding:'24px', textAlign:'center',
              background: result.error ? 'rgba(239,68,68,0.1)' : 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.08))',
              border: result.error ? '1px solid rgba(239,68,68,0.25)' : '1px solid rgba(59,130,246,0.2)',
            }}>
              {result.error ? (
                <p style={{ color:'#f87171', fontWeight:600, fontSize:'14px' }}>⚠️ {result.message}</p>
              ) : (
                <>
                  <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', marginBottom:'8px' }}>{result.name}</p>
                  <p className="gradient-text" style={{ fontSize:'36px', fontWeight:900 }}>{result.value.toLocaleString('id-ID')}</p>
                  <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.4)', marginTop:'4px' }}>{result.unit}</p>
                </>
              )}
            </div>
          )}
        </>
      )}

      {/* TAB: Unsur-unsur */}
      {activeTab === 'unsur' && (
        <div>
          <h3 style={{ fontSize:'11px', fontWeight:700, color:'rgba(255,255,255,0.35)', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'16px' }}>
            Unsur-unsur {shape.name}
          </h3>
          {shape.elements && (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'12px', marginBottom:'20px' }}>
              {Object.entries(shape.elements).map(([key, val]) => {
                const labels = {
                  sisi: '📐 Sisi', rusuk: '📏 Rusuk', titikSudut: '📍 Titik Sudut',
                  diagonalSisi: '↗️ Diagonal Sisi', diagonalRuang: '↘️ Diagonal Ruang',
                  bidangDiagonal: '🔷 Bidang Diagonal',
                }
                return (
                  <div key={key} style={{
                    background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
                    borderRadius:'12px', padding:'16px', textAlign:'center',
                  }}>
                    <div style={{ fontSize:'24px', fontWeight:900, color:'#60a5fa', marginBottom:'4px' }}>{val}</div>
                    <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.4)', fontWeight:500 }}>{labels[key] || key}</div>
                  </div>
                )
              })}
            </div>
          )}
          <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'14px', padding:'18px' }}>
            <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.5)', lineHeight:1.7 }}>{shape.description}</p>
          </div>
        </div>
      )}

      {/* TAB: Sifat-sifat */}
      {activeTab === 'sifat' && (
        <div>
          <h3 style={{ fontSize:'11px', fontWeight:700, color:'rgba(255,255,255,0.35)', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'16px' }}>
            Sifat-sifat {shape.name}
          </h3>
          <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'14px', padding:'18px' }}>
            <ul style={{ listStyle:'none', padding:0 }}>
              {shape.properties.map((prop, i) => (
                <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:'12px', fontSize:'14px', color:'rgba(255,255,255,0.6)', padding:'10px 0', borderBottom: i < shape.properties.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', lineHeight:1.6 }}>
                  <span style={{ width:'24px', height:'24px', background:'rgba(59,130,246,0.15)', border:'1px solid rgba(59,130,246,0.3)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', color:'#60a5fa', fontWeight:700, flexShrink:0 }}>{i + 1}</span>
                  {prop}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}