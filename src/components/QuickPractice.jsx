import { useState } from 'react'
import SHAPE_ICONS from './ShapeIcons'

const QUESTIONS = [
  {
    id: 1,
    category: 'Kubus',
    shapeId: 'kubus',
    question: 'Sebuah kubus memiliki panjang sisi 5 cm. Berapakah volumenya?',
    hint: 'V = s³',
    answer: 125,
    unit: 'cm³',
    explanation: 'V = s³ = 5³ = 5 × 5 × 5 = 125 cm³',
  },
  {
    id: 2,
    category: 'Kubus',
    shapeId: 'kubus',
    question: 'Hitunglah luas permukaan kubus dengan sisi 4 cm!',
    hint: 'L = 6 × s²',
    answer: 96,
    unit: 'cm²',
    explanation: 'L = 6 × s² = 6 × 4² = 6 × 16 = 96 cm²',
  },
  {
    id: 3,
    category: 'Balok',
    shapeId: 'balok',
    question: 'Volume balok dengan panjang 6 cm, lebar 4 cm, dan tinggi 3 cm adalah?',
    hint: 'V = p × l × t',
    answer: 72,
    unit: 'cm³',
    explanation: 'V = p × l × t = 6 × 4 × 3 = 72 cm³',
  },
  {
    id: 4,
    category: 'Bola',
    shapeId: 'bola',
    question: 'Volume bola dengan jari-jari 3 cm adalah? (bulatkan ke satuan)',
    hint: 'V = 4/3 × π × r³',
    answer: 113,
    unit: 'cm³',
    explanation: 'V = 4/3 × π × 3³ = 4/3 × 3.14 × 27 = 113.04 ≈ 113 cm³',
  },
  {
    id: 5,
    category: 'Tabung',
    shapeId: 'tabung',
    question: 'Volume tabung dengan jari-jari 7 cm dan tinggi 10 cm? (bulatkan)',
    hint: 'V = π × r² × t',
    answer: 1539,
    unit: 'cm³',
    explanation: 'V = π × 7² × 10 = 3.14 × 49 × 10 = 1538.6 ≈ 1539 cm³',
  },
  {
    id: 6,
    category: 'Kerucut',
    shapeId: 'kerucut',
    question: 'Volume kerucut dengan r = 6 cm dan t = 8 cm? (bulatkan)',
    hint: 'V = 1/3 × π × r² × t',
    answer: 301,
    unit: 'cm³',
    explanation: 'V = 1/3 × π × 6² × 8 = 1/3 × 3.14 × 36 × 8 = 301.44 ≈ 301 cm³',
  },
  {
    id: 7,
    category: 'Limas',
    shapeId: 'limas',
    question: 'Volume limas segi empat dengan sisi alas 6 cm dan tinggi 9 cm?',
    hint: 'V = 1/3 × s² × t',
    answer: 108,
    unit: 'cm³',
    explanation: 'V = 1/3 × 6² × 9 = 1/3 × 36 × 9 = 108 cm³',
  },
  {
    id: 8,
    category: 'Kubus',
    shapeId: 'kubus',
    question: 'Diagonal ruang kubus dengan sisi 4 cm? (bulatkan ke satuan)',
    hint: 'd = s × √3',
    answer: 7,
    unit: 'cm',
    explanation: 'd = 4 × √3 = 4 × 1.732 = 6.928 ≈ 7 cm',
  },
  {
    id: 9,
    category: 'Bola',
    shapeId: 'bola',
    question: 'Luas permukaan bola dengan jari-jari 7 cm? (bulatkan)',
    hint: 'L = 4 × π × r²',
    answer: 616,
    unit: 'cm²',
    explanation: 'L = 4 × π × 7² = 4 × 3.14 × 49 = 615.44 ≈ 616 cm²',
  },
  {
    id: 10,
    category: 'Balok',
    shapeId: 'balok',
    question: 'Luas permukaan balok dengan p=8, l=5, t=3 cm?',
    hint: 'L = 2(pl + pt + lt)',
    answer: 158,
    unit: 'cm²',
    explanation: 'L = 2(8×5 + 8×3 + 5×3) = 2(40 + 24 + 15) = 2 × 79 = 158 cm²',
  },
]

export default function QuickPractice() {
  const [currentQ, setCurrentQ] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)

  const question = QUESTIONS[currentQ]
  const IconComp = SHAPE_ICONS[question.shapeId]

  const checkAnswer = () => {
    if (!userAnswer.trim()) return
    const num = parseInt(userAnswer)
    const correct = num === question.answer
    setFeedback(correct ? 'correct' : 'wrong')
    setShowExplanation(true)
    setAnswered(prev => prev + 1)
    if (correct) setScore(prev => prev + 1)
  }

  const nextQuestion = () => {
    setCurrentQ((prev) => (prev + 1) % QUESTIONS.length)
    setUserAnswer('')
    setFeedback(null)
    setShowHint(false)
    setShowExplanation(false)
  }

  const resetQuiz = () => {
    setCurrentQ(0)
    setUserAnswer('')
    setFeedback(null)
    setShowHint(false)
    setScore(0)
    setAnswered(0)
    setShowExplanation(false)
  }

  const percentage = answered > 0 ? Math.round((score / answered) * 100) : 0

  return (
    <section id="practice" style={{ padding:'80px 0', background:'linear-gradient(180deg, transparent, rgba(59,130,246,0.03), transparent)' }}>
      <div className="section-padding" style={{ maxWidth:'1200px', margin:'0 auto' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'48px' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'50px', padding:'6px 18px', marginBottom:'16px' }}>
            <span style={{ fontSize:'11px', color:'#60a5fa', fontWeight:700, textTransform:'uppercase', letterSpacing:'1.5px' }}>Latihan Soal</span>
          </div>
          <h2 style={{ fontSize:'clamp(1.8rem, 4vw, 2.8rem)', fontWeight:800, marginBottom:'12px' }}>
            <span className="gradient-text">Uji Pemahamanmu</span>
          </h2>
          <p style={{ color:'rgba(255,255,255,0.4)', maxWidth:'500px', margin:'0 auto', fontSize:'15px' }}>
            Jawab soal-soal berikut untuk menguji pemahaman materi bangun ruang
          </p>
        </div>

        {/* Score Board */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'16px', maxWidth:'500px', margin:'0 auto 40px' }} className="score-grid">
          <div className="glass" style={{ padding:'20px', textAlign:'center' }}>
            <div className="gradient-text" style={{ fontSize:'28px', fontWeight:900 }}>{answered}</div>
            <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.35)', marginTop:'4px' }}>Dijawab</div>
          </div>
          <div className="glass" style={{ padding:'20px', textAlign:'center' }}>
            <div style={{ fontSize:'28px', fontWeight:900, color:'#4ade80' }}>{score}</div>
            <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.35)', marginTop:'4px' }}>Benar</div>
          </div>
          <div className="glass" style={{ padding:'20px', textAlign:'center' }}>
            <div style={{ fontSize:'28px', fontWeight:900, color: percentage >= 70 ? '#4ade80' : percentage >= 40 ? '#fbbf24' : '#f87171' }}>{percentage}%</div>
            <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.35)', marginTop:'4px' }}>Akurasi</div>
          </div>
        </div>

        {/* Question Card */}
        <div className="glass-strong question-card" style={{ maxWidth:'700px', margin:'0 auto', padding:'36px', position:'relative', overflow:'hidden' }}>

          {/* Progress */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
              {IconComp && <IconComp size={28} color="#60a5fa" />}
              <span style={{ fontSize:'13px', fontWeight:600, color:'#60a5fa', background:'rgba(59,130,246,0.15)', padding:'4px 14px', borderRadius:'50px' }}>{question.category}</span>
            </div>
            <span style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)', fontWeight:500 }}>
              Soal {currentQ + 1} / {QUESTIONS.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div style={{ width:'100%', height:'4px', background:'rgba(255,255,255,0.06)', borderRadius:'2px', marginBottom:'28px' }}>
            <div style={{ width:`${((currentQ + 1) / QUESTIONS.length) * 100}%`, height:'100%', background:'linear-gradient(90deg, #3b82f6, #06b6d4)', borderRadius:'2px', transition:'width 0.5s ease' }} />
          </div>

          {/* Question */}
          <p className="question-text" style={{ fontSize:'18px', fontWeight:600, color:'#fff', lineHeight:1.6, marginBottom:'8px' }}>
            {question.question}
          </p>

          {/* Hint */}
          <div style={{ marginBottom:'24px' }}>
            {!showHint ? (
              <button onClick={() => setShowHint(true)} style={{
                background:'none', border:'none', color:'#60a5fa', fontSize:'13px',
                cursor:'pointer', fontWeight:500, padding:0,
              }}>💡 Tampilkan petunjuk</button>
            ) : (
              <div style={{ background:'rgba(59,130,246,0.08)', border:'1px solid rgba(59,130,246,0.15)', borderRadius:'10px', padding:'12px 16px', fontSize:'14px', color:'#93c5fd' }}>
                💡 Rumus: <strong style={{ fontFamily:'monospace' }}>{question.hint}</strong>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ display:'flex', gap:'12px', marginBottom:'16px' }} className="answer-row">
            <div style={{ flex:1, position:'relative' }}>
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => { setUserAnswer(e.target.value); setFeedback(null); setShowExplanation(false) }}
                onKeyDown={(e) => { if (e.key === 'Enter' && !feedback) checkAnswer() }}
                placeholder="Ketik jawaban..."
                disabled={!!feedback}
                className="input-field"
                style={{ paddingRight:'50px' }}
              />
              <span style={{ position:'absolute', right:'16px', top:'50%', transform:'translateY(-50%)', fontSize:'13px', color:'rgba(255,255,255,0.3)' }}>{question.unit}</span>
            </div>
            {!feedback ? (
              <button onClick={checkAnswer} className="btn-primary" style={{ padding:'12px 28px', fontSize:'14px', whiteSpace:'nowrap' }}>
                Cek Jawaban
              </button>
            ) : (
              <button onClick={nextQuestion} className="btn-primary" style={{ padding:'12px 28px', fontSize:'14px', whiteSpace:'nowrap', background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
                Soal Berikutnya →
              </button>
            )}
          </div>

          {/* Feedback */}
          {feedback && (
            <div style={{
              padding:'16px 20px', borderRadius:'12px', marginTop:'16px',
              background: feedback === 'correct' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
              border: feedback === 'correct' ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom: showExplanation ? '10px' : 0 }}>
                <span style={{ fontSize:'20px' }}>{feedback === 'correct' ? '✅' : '❌'}</span>
                <span style={{
                  fontWeight:700, fontSize:'15px',
                  color: feedback === 'correct' ? '#4ade80' : '#f87171',
                }}>
                  {feedback === 'correct' ? 'Benar! Hebat!' : `Salah! Jawaban yang benar: ${question.answer} ${question.unit}`}
                </span>
              </div>
              {showExplanation && (
                <div style={{ fontSize:'13px', color:'rgba(255,255,255,0.5)', lineHeight:1.6, paddingLeft:'30px' }}>
                  <strong>Penjelasan:</strong> {question.explanation}
                </div>
              )}
            </div>
          )}

          {/* Reset */}
          {answered >= 3 && (
            <div style={{ textAlign:'center', marginTop:'24px' }}>
              <button onClick={resetQuiz} style={{
                background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
                color:'rgba(255,255,255,0.5)', fontSize:'13px', fontWeight:500,
                borderRadius:'10px', padding:'10px 24px', cursor:'pointer', transition:'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.color='#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='rgba(255,255,255,0.5)' }}
              >🔄 Mulai Ulang Quiz</button>
            </div>
          )}
        </div>

        {/* Question Navigator */}
        <div style={{ display:'flex', justifyContent:'center', gap:'8px', marginTop:'32px', flexWrap:'wrap' }}>
          {QUESTIONS.map((q, i) => (
            <button key={q.id} onClick={() => { setCurrentQ(i); setUserAnswer(''); setFeedback(null); setShowHint(false); setShowExplanation(false) }}
              style={{
                width:'40px', height:'40px', borderRadius:'10px', cursor:'pointer',
                fontSize:'13px', fontWeight:600, transition:'all 0.3s',
                border: currentQ === i ? '2px solid #3b82f6' : '1px solid rgba(255,255,255,0.08)',
                background: currentQ === i ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
                color: currentQ === i ? '#60a5fa' : 'rgba(255,255,255,0.4)',
              }}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .score-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 10px !important; }
          .score-grid .glass { padding: 14px !important; }
          .answer-row { flex-direction: column !important; }
          .question-card { padding: 20px !important; }
          .question-text { font-size: 15px !important; }
        }
      `}</style>
    </section>
  )
}