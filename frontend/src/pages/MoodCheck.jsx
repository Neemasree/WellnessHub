import { useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MOOD_OPTIONS = [
  { value:'great', label:'Great', emoji:'😄', color:'#10b981', desc:'Feeling wonderful today!' },
  { value:'good', label:'Good', emoji:'🙂', color:'#6366f1', desc:'Pretty good overall' },
  { value:'okay', label:'Okay', emoji:'😐', color:'#f59e0b', desc:'Getting through the day' },
  { value:'sad', label:'Sad', emoji:'😢', color:'#f97316', desc:'Feeling low today' },
  { value:'sick', label:'Unwell', emoji:'😷', color:'#8b5cf6', desc:'Not feeling well' },
  { value:'struggling', label:'Struggling', emoji:'😰', color:'#ef4444', desc:'Finding things hard' },
];

export default function MoodCheck() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState('');
  const [journal, setJournal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    if (!selected && !journal.trim()) return;
    setLoading(true);
    try {
      const { data } = await API.post('/ai/analyze-mood', { mood: selected, journalEntry: journal });
      setResult(data.analysis);
      updateUser({ currentMood: { mood: data.analysis.detectedMood, moodScore: data.analysis.moodScore, updatedAt: new Date() } });

      // Also save as mood entry
      if (selected) {
        await API.post('/mood', { mood: selected, journalEntry: journal });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const RISK_COLORS = { Low:'#10b981', Moderate:'#f59e0b', High:'#ef4444' };

  if (result) return (
    <div className="page-enter" style={{ maxWidth:'600px', margin:'0 auto' }}>
      <div className="hero-banner" style={{ marginBottom:'1.5rem', textAlign:'center' }}>
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>
            {MOOD_OPTIONS.find(m => m.value === result.detectedMood)?.emoji || '🎯'}
          </div>
          <h2 style={{ fontSize:'1.5rem', fontWeight:700, marginBottom:'0.5rem' }}>AI Analysis Complete</h2>
          <p style={{ color:'rgba(255,255,255,0.7)', marginBottom:'1rem' }}>{result.summary}</p>
          <span className={`badge badge-${result.riskLevel?.toLowerCase()}`} style={{ fontSize:'0.85rem' }}>
            {result.riskLevel} Risk
          </span>
        </div>
      </div>

      <div className="card" style={{ marginBottom:'1rem' }}>
        <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>✨ AI Suggestions for You</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
          {result.suggestions?.map((s, i) => (
            <div key={i} style={{ display:'flex', gap:'0.75rem', padding:'0.875rem', background:'rgba(99,102,241,0.07)', borderRadius:'10px' }}>
              <span style={{ color:'#818cf8', fontWeight:800 }}>0{i+1}</span>
              <p style={{ fontSize:'0.875rem', color:'#cbd5e1' }}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
        <div className="stat-card">
          <div className="stat-value" style={{ color: RISK_COLORS[result.riskLevel] }}>{result.riskLevel}</div>
          <div className="stat-label">Risk Level</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color:'#6366f1' }}>{result.moodScore}/5</div>
          <div className="stat-label">Mood Score</div>
        </div>
      </div>

      <div style={{ display:'flex', gap:'1rem', marginTop:'1.5rem' }}>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')} style={{ flex:1 }}>
          🏠 Go to Dashboard
        </button>
        <button className="btn btn-secondary" onClick={() => { setResult(null); setSelected(''); setJournal(''); }} style={{ flex:1 }}>
          ↩ Check Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="page-enter" style={{ maxWidth:'600px', margin:'0 auto' }}>
      <div style={{ marginBottom:'1.5rem' }}>
        <h1 style={{ fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Daily Mood Check-in 😊</h1>
        <p style={{ color:'#64748b' }}>Tell us how you're feeling and our AI will provide personalized support</p>
      </div>

      <div className="card" style={{ marginBottom:'1rem' }}>
        <h3 style={{ fontWeight:600, marginBottom:'1rem', color:'#94a3b8' }}>How are you feeling right now?</h3>
        <div className="mood-grid">
          {MOOD_OPTIONS.map(m => (
            <button key={m.value} className={`mood-btn ${selected === m.value ? 'selected' : ''}`}
              onClick={() => setSelected(m.value)}
              style={selected === m.value ? { borderColor: m.color, background: `${m.color}22` } : {}}>
              <span className="mood-emoji">{m.emoji}</span>
              <span>{m.label}</span>
              <span style={{ fontSize:'0.7rem', color:'#475569' }}>{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom:'1.5rem' }}>
        <h3 style={{ fontWeight:600, marginBottom:'0.75rem', color:'#94a3b8' }}>
          🤖 Tell our AI more (optional but powerful)
        </h3>
        <p style={{ fontSize:'0.8rem', color:'#475569', marginBottom:'0.75rem' }}>
          The more you share, the better our AI can understand and support you.
        </p>
        <textarea className="input-field" rows={4} placeholder="How's your day going? Any stress, wins, worries or thoughts? Our AI reads this to personalize your dashboard..."
          value={journal} onChange={e => setJournal(e.target.value)} style={{ resize:'vertical', minHeight:'100px' }} />
      </div>

      <button className="btn btn-primary" onClick={handleSubmit}
        disabled={loading || (!selected && !journal.trim())} style={{ width:'100%', padding:'1rem', fontSize:'1rem' }}>
        {loading ? (
          <><span className="spinner" style={{ width:'20px', height:'20px', borderWidth:'2px' }} /> Analyzing with AI...</>
        ) : '✨ Analyze My Mood'}
      </button>
    </div>
  );
}
