import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const steps = [
  {
    key: 'stress',
    question: "How stressed are you feeling right now?",
    emoji: '🧠',
    options: [
      { value: 'not_stressed', label: 'Not Stressed', desc: "I'm feeling good and calm", emoji: '😌' },
      { value: 'moderately_stressed', label: 'Moderately Stressed', desc: 'Some pressure but managing', emoji: '😤' },
      { value: 'very_stressed', label: 'Very Stressed', desc: "I'm overwhelmed right now", emoji: '😰' },
    ]
  },
  {
    key: 'exams',
    question: 'Do you have upcoming exams?',
    emoji: '📚',
    options: [
      { value: 'no_exams', label: 'No Exams', desc: 'No exams scheduled soon', emoji: '🎉' },
      { value: 'exams_soon', label: 'Exams Soon', desc: 'Within the next 2 weeks', emoji: '📅' },
      { value: 'exams_very_soon', label: 'Exams This Week', desc: 'Crunch time!', emoji: '⚡' },
    ]
  },
  {
    key: 'challenges',
    question: 'Are you facing any personal challenges?',
    emoji: '💪',
    options: [
      { value: 'no_challenges', label: 'No Challenges', desc: "Things are going well", emoji: '✨' },
      { value: 'minor_challenges', label: 'Minor Challenges', desc: 'Small hurdles to overcome', emoji: '🌊' },
      { value: 'major_challenges', label: 'Major Challenges', desc: 'Significant difficulties', emoji: '🏔️' },
    ]
  }
];

export default function Assessment() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);

  const step = steps[current];
  const isLast = current === steps.length - 1;

  const handleSelect = (value) => {
    setAnswers({ ...answers, [step.key]: value });
  };

  const handleNext = async () => {
    if (!answers[step.key]) return;
    if (isLast) {
      setLoading(true);
      try {
        await API.put('/auth/assessment', answers);
        updateUser({ assessment: { ...answers, completedAt: new Date() } });
        navigate('/dashboard');
      } catch (err) {
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    } else {
      setCurrent(current + 1);
    }
  };

  const progress = ((current + 1) / steps.length) * 100;

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg, #0f0f23 0%, #1a1a35 100%)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:'1.5rem'
    }}>
      <div className="page-enter" style={{ width:'100%', maxWidth:'560px' }}>
        <div style={{ marginBottom:'2rem' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.75rem' }}>
            <span style={{ fontSize:'0.8rem', color:'#64748b', fontWeight:600 }}>INITIAL ASSESSMENT</span>
            <span style={{ fontSize:'0.8rem', color:'#818cf8', fontWeight:600 }}>{current + 1} of {steps.length}</span>
          </div>
          <div style={{ height:'4px', background:'rgba(255,255,255,0.05)', borderRadius:'999px', overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${progress}%`, background:'linear-gradient(90deg, #6366f1, #8b5cf6)', borderRadius:'999px', transition:'width 0.5s ease' }} />
          </div>
        </div>

        <div className="card" style={{ padding:'2.5rem' }}>
          <div style={{ textAlign:'center', marginBottom:'2rem' }}>
            <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>{step.emoji}</div>
            <h2 style={{ fontSize:'1.5rem', fontWeight:700, lineHeight:1.3 }}>{step.question}</h2>
            <p style={{ color:'#64748b', marginTop:'0.5rem', fontSize:'0.875rem' }}>This helps us personalize your experience</p>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem', marginBottom:'2rem' }}>
            {step.options.map(opt => (
              <button key={opt.value} onClick={() => handleSelect(opt.value)}
                style={{
                  display:'flex', alignItems:'center', gap:'1rem',
                  padding:'1rem 1.25rem',
                  background: answers[step.key] === opt.value ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  border: answers[step.key] === opt.value ? '2px solid #6366f1' : '2px solid rgba(255,255,255,0.06)',
                  borderRadius:'12px', cursor:'pointer', transition:'all 0.2s', textAlign:'left', color:'inherit',
                  width:'100%'
                }}>
                <span style={{ fontSize:'1.75rem' }}>{opt.emoji}</span>
                <div>
                  <div style={{ fontWeight:600, fontSize:'0.95rem' }}>{opt.label}</div>
                  <div style={{ fontSize:'0.8rem', color:'#64748b', marginTop:'0.15rem' }}>{opt.desc}</div>
                </div>
                {answers[step.key] === opt.value && (
                  <span style={{ marginLeft:'auto', color:'#6366f1', fontSize:'1.25rem' }}>✓</span>
                )}
              </button>
            ))}
          </div>

          <button className="btn btn-primary" onClick={handleNext}
            disabled={!answers[step.key] || loading}
            style={{ width:'100%', padding:'0.9rem' }}>
            {loading ? <span className="spinner" style={{ width:'18px', height:'18px', borderWidth:'2px' }} /> : isLast ? '🚀 Go to Dashboard' : 'Next →'}
          </button>

          {current > 0 && (
            <button onClick={() => setCurrent(current - 1)}
              style={{ background:'none', border:'none', color:'#64748b', cursor:'pointer', marginTop:'1rem', display:'block', margin:'1rem auto 0', fontSize:'0.875rem' }}>
              ← Go back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
