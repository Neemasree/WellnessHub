import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const MOOD_OPTIONS = [
  { value: 'great', label: 'Great', emoji: '😄', color: '#10b981' },
  { value: 'good', label: 'Good', emoji: '🙂', color: '#6366f1' },
  { value: 'okay', label: 'Okay', emoji: '😐', color: '#f59e0b' },
  { value: 'sad', label: 'Sad', emoji: '😢', color: '#f97316' },
  { value: 'sick', label: 'Unwell', emoji: '😷', color: '#8b5cf6' },
  { value: 'struggling', label: 'Struggling', emoji: '😰', color: '#ef4444' },
];

export default function Login() {
  const { login, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = credentials, 2 = mood check-in
  const [form, setForm] = useState({ email: '', password: '' });
  const [selectedMood, setSelectedMood] = useState('');
  const [journal, setJournal] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const user = await login(form.email, form.password);
      setLoggedInUser(user);
      setStep(2); // Go to mood check-in
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMoodSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API.post('/ai/analyze-mood', {
        mood: selectedMood,
        journalEntry: journal
      });
      // Update local user state with new mood
      updateUser({ currentMood: { mood: data.analysis.detectedMood, moodScore: data.analysis.moodScore, updatedAt: new Date() } });
      navigate('/dashboard');
    } catch (err) {
      // Still navigate even on AI error
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const skipMoodCheck = () => navigate('/dashboard');

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a35 50%, #0f172a 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem'
    }}>
      {/* Background orbs */}
      <div style={{ position:'fixed', top:'10%', left:'5%', width:'400px', height:'400px',
        background:'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', borderRadius:'50%', pointerEvents:'none' }} />
      <div style={{ position:'fixed', bottom:'10%', right:'5%', width:'300px', height:'300px',
        background:'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', borderRadius:'50%', pointerEvents:'none' }} />

      <div className="page-enter" style={{ width:'100%', maxWidth:'440px', position:'relative', zIndex:1 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ width:'56px', height:'56px', borderRadius:'16px',
            background:'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display:'flex', alignItems:'center', justifyContent:'center',
            margin:'0 auto 1rem', boxShadow:'0 8px 30px rgba(99,102,241,0.4)' }}>
            <span style={{ fontSize:'1.5rem' }}>🧠</span>
          </div>
          <h1 style={{ fontSize:'1.75rem', fontWeight:800, color:'#f1f5f9' }}>
            Wellness<span className="gradient-text">Hub</span>
          </h1>
          <p style={{ color:'#64748b', marginTop:'0.25rem', fontSize:'0.875rem' }}>AI-Powered Student Mental Health</p>
        </div>

        <div className="card" style={{ padding:'2rem' }}>
          {step === 1 ? (
            <>
              <h2 style={{ fontSize:'1.4rem', fontWeight:700, marginBottom:'0.5rem' }}>Welcome back 👋</h2>
              <p style={{ color:'#64748b', fontSize:'0.875rem', marginBottom:'1.75rem' }}>Sign in to your wellness dashboard</p>

              {error && (
                <div style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:'10px',
                  padding:'0.75rem 1rem', marginBottom:'1.25rem', color:'#f87171', fontSize:'0.875rem' }}>
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div style={{ marginBottom:'1.25rem' }}>
                  <label className="label">Email Address</label>
                  <input className="input-field" type="email" placeholder="you@university.edu" required
                    value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div style={{ marginBottom:'1.5rem' }}>
                  <label className="label">Password</label>
                  <input className="input-field" type="password" placeholder="••••••••" required
                    value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                </div>
                <button className="btn btn-primary" type="submit" disabled={loading} style={{ width:'100%', padding:'0.9rem' }}>
                  {loading ? <span className="spinner" style={{ width:'18px', height:'18px', borderWidth:'2px' }} /> : 'Sign In →'}
                </button>
              </form>

              <p style={{ textAlign:'center', marginTop:'1.5rem', color:'#64748b', fontSize:'0.875rem' }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ color:'#818cf8', fontWeight:600, textDecoration:'none' }}>Create one free</Link>
              </p>
            </>
          ) : (
            <>
              <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
                <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem' }}>🌤️</div>
                <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:'0.5rem' }}>
                  Hi {loggedInUser?.name?.split(' ')[0]}! How are you feeling?
                </h2>
                <p style={{ color:'#64748b', fontSize:'0.875rem' }}>
                  Our AI will analyze your current state and personalize your dashboard
                </p>
              </div>

              <div className="mood-grid" style={{ marginBottom:'1.25rem' }}>
                {MOOD_OPTIONS.map(m => (
                  <button key={m.value} className={`mood-btn ${selectedMood === m.value ? 'selected' : ''}`}
                    onClick={() => setSelectedMood(m.value)}
                    style={selectedMood === m.value ? { borderColor: m.color, background: `${m.color}22` } : {}}>
                    <span className="mood-emoji">{m.emoji}</span>
                    {m.label}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom:'1.25rem' }}>
                <label className="label">Tell us more (optional)</label>
                <textarea className="input-field" rows={3} placeholder="How's your day going? Any stress, worries, or wins to share? Our AI reads this to give you better support..."
                  value={journal} onChange={e => setJournal(e.target.value)}
                  style={{ resize:'vertical', minHeight:'80px' }} />
              </div>

              <button className="btn btn-primary" onClick={handleMoodSubmit}
                disabled={loading || (!selectedMood && !journal.trim())} style={{ width:'100%', padding:'0.9rem', marginBottom:'0.75rem' }}>
                {loading ? <span className="spinner" style={{ width:'18px', height:'18px', borderWidth:'2px' }} /> : '✨ Analyze & Open Dashboard'}
              </button>
              <button className="btn btn-secondary" onClick={skipMoodCheck} style={{ width:'100%', padding:'0.75rem' }}>
                Skip for now
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
