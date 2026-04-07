import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const RISK_COLORS = { Low:'#10b981', Moderate:'#f59e0b', High:'#ef4444' };
const MOOD_ICONS = { great:'😄', good:'🙂', okay:'😐', sad:'😢', sick:'😷', struggling:'😰' };

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetchPlan();
  }, []);

  const fetchPlan = async () => {
    try {
      const { data } = await API.get('/dashboard');
      setPlan(data.plan);
      if (data.plan?.videoRecommendations?.[0]) {
        setActiveVideo(data.plan.videoRecommendations[0]);
      }
    } catch (err) {
      console.error('Dashboard plan error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'60vh', flexDirection:'column', gap:'1rem' }}>
      <div className="spinner" style={{ width:'50px', height:'50px' }} />
      <p style={{ color:'#64748b' }}>Generating your personalized plan...</p>
    </div>
  );

  const analysis = plan?.analysis || {};
  const riskColor = RISK_COLORS[analysis.riskLevel] || '#6366f1';

  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-banner" style={{ marginBottom:'1.5rem' }}>
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1rem' }}>
            <span style={{ fontSize:'2rem' }}>{MOOD_ICONS[user?.currentMood?.mood] || '🌤️'}</span>
            <div>
              <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.6)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>
                AI-Personalized Dashboard
              </div>
              <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.5)', marginTop:'2px' }}>
                Current mood: <span style={{ color:'#a5b4fc', fontWeight:600 }}>{user?.currentMood?.mood || 'Not checked'}</span>
              </div>
            </div>
          </div>
          <h2 style={{ fontSize:'1.6rem', fontWeight:800, marginBottom:'0.5rem', lineHeight:1.2 }}>
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h2>
          <p style={{ color:'rgba(255,255,255,0.7)', fontSize:'0.95rem', maxWidth:'600px', lineHeight:1.5 }}>
            {plan?.greeting || 'Your personalized insights are ready below.'}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'1rem', marginBottom:'1.5rem' }}>
        {[
          { label:'Risk Level', value: analysis.riskLevel || '—', color: riskColor, icon:'⚡' },
          { label:'Mood Score', value: `${(user?.currentMood?.moodScore || 3)}/5`, color:'#6366f1', icon:'🎯' },
          { label:'Streak', value: `${analysis.streak || 0} days`, color:'#10b981', icon:'🔥' },
          { label:'Academic Load', value: analysis.academicStress || 'Low', color:'#f59e0b', icon:'📚' },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize:'1.25rem', marginBottom:'0.5rem' }}>{stat.icon}</div>
            <div className="stat-value" style={{ color: stat.color, fontSize:'1.25rem' }}>{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem', marginBottom:'1.5rem' }}>
        {/* AI Tips */}
        <div className="card">
          <h3 style={{ fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
            <span>✨</span> AI Recommendations
          </h3>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {(plan?.tips || ['Loading your personalized tips...']).map((tip, i) => (
              <div key={i} style={{ display:'flex', gap:'0.75rem', padding:'0.875rem', background:'rgba(99,102,241,0.07)', borderRadius:'10px', border:'1px solid rgba(99,102,241,0.15)' }}>
                <span style={{ color:'#818cf8', fontWeight:800, fontSize:'0.85rem', flexShrink:0, marginTop:'1px' }}>0{i+1}</span>
                <p style={{ fontSize:'0.875rem', color:'#cbd5e1', lineHeight:1.5 }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Video */}
        <div className="card">
          <h3 style={{ fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
            <span>🎬</span> Recommended Video
          </h3>
          {activeVideo && (
            <>
              <div style={{ borderRadius:'10px', overflow:'hidden', marginBottom:'0.75rem', background:'#000', aspectRatio:'16/9' }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0&modestbranding=1`}
                  style={{ width:'100%', height:'100%', border:'none' }}
                  allowFullScreen title={activeVideo.title} />
              </div>
              <p style={{ fontSize:'0.8rem', color:'#64748b', marginBottom:'0.75rem', fontStyle:'italic' }}>{activeVideo.caption}</p>
              <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
                {plan?.videoRecommendations?.map((v, i) => (
                  <button key={i} onClick={() => setActiveVideo(v)}
                    style={{ fontSize:'0.75rem', padding:'0.35rem 0.75rem', borderRadius:'999px', cursor:'pointer',
                      background: activeVideo.videoId === v.videoId ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                      border: activeVideo.videoId === v.videoId ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.08)',
                      color: activeVideo.videoId === v.videoId ? '#a5b4fc' : '#64748b', transition:'all 0.2s' }}>
                    {i + 1}. {v.title.substring(0, 20)}...
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Status Cards Row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'1rem', marginBottom:'1.5rem' }}>
        {[
          { label:'Emotional State', value: analysis.emotionalState || '—', icon:'💭', color:'#8b5cf6' },
          { label:'Behavior Pattern', value: analysis.behavior || '—', icon:'📈', color:'#06b6d4' },
          { label:'Stress Level', value: plan?.stressLabel || '—', icon:'🌡️', color:'#f59e0b' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign:'center', padding:'1.25rem' }}>
            <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>{c.icon}</div>
            <div style={{ fontSize:'1rem', fontWeight:700, color: c.color, marginBottom:'0.25rem' }}>{c.value}</div>
            <div style={{ fontSize:'0.75rem', color:'#475569', textTransform:'uppercase', letterSpacing:'0.05em' }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
        <button onClick={() => navigate('/mood')} className="card"
          style={{ textAlign:'left', cursor:'pointer', border:'1px solid rgba(16,185,129,0.2)', background:'rgba(16,185,129,0.05)' }}>
          <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>😊</div>
          <div style={{ fontWeight:700, marginBottom:'0.25rem' }}>Daily Mood Check-in</div>
          <div style={{ fontSize:'0.8rem', color:'#64748b' }}>Update your mood to get better AI recommendations</div>
          <div style={{ fontSize:'0.8rem', color:'#34d399', marginTop:'0.75rem', fontWeight:600 }}>Start check-in →</div>
        </button>
        <button onClick={() => navigate('/progress')} className="card"
          style={{ textAlign:'left', cursor:'pointer', border:'1px solid rgba(99,102,241,0.2)', background:'rgba(99,102,241,0.05)' }}>
          <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>📊</div>
          <div style={{ fontWeight:700, marginBottom:'0.25rem' }}>View Progress</div>
          <div style={{ fontSize:'0.8rem', color:'#64748b' }}>Track your mental wellness journey over time</div>
          <div style={{ fontSize:'0.8rem', color:'#818cf8', marginTop:'0.75rem', fontWeight:600 }}>View history →</div>
        </button>
      </div>
    </div>
  );
}
