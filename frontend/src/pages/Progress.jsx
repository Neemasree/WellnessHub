import { useEffect, useState } from 'react';
import API from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MOOD_COLORS = { great:'#10b981', good:'#6366f1', okay:'#f59e0b', sad:'#f97316', sick:'#8b5cf6', struggling:'#ef4444' };
const MOOD_EMOJI = { great:'😄', good:'🙂', okay:'😐', sad:'😢', sick:'😷', struggling:'😰' };

export default function Progress() {
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [historyRes, statsRes] = await Promise.all([
        API.get('/mood/history?limit=30'),
        API.get('/mood/stats')
      ]);
      setHistory(historyRes.data.entries || []);
      setStats(statsRes.data.stats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'60vh', flexDirection:'column', gap:'1rem' }}>
      <div className="spinner" style={{ width:'50px', height:'50px' }} />
      <p style={{ color:'#64748b' }}>Loading your progress...</p>
    </div>
  );

  // Transform for chart
  const chartData = [...history].reverse().slice(0, 14).map(entry => ({
    date: new Date(entry.createdAt).toLocaleDateString('en-US', { month:'short', day:'numeric' }),
    score: entry.moodScore,
    mood: entry.mood
  }));

  const moodCountData = Object.entries(stats?.moodCounts || {}).map(([mood, count]) => ({
    mood: mood.charAt(0).toUpperCase() + mood.slice(1),
    count,
    fill: MOOD_COLORS[mood] || '#6366f1'
  }));

  const avgScore = stats?.average || 0;
  const avgColor = avgScore >= 4 ? '#10b981' : avgScore >= 3 ? '#f59e0b' : '#ef4444';

  return (
    <div className="page-enter">
      <div style={{ marginBottom:'1.5rem' }}>
        <h1 style={{ fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Progress & Analytics 📊</h1>
        <p style={{ color:'#64748b' }}>Track your mental wellness journey over time</p>
      </div>

      {/* Summary stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'1rem', marginBottom:'1.5rem' }}>
        <div className="stat-card">
          <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>📈</div>
          <div className="stat-value" style={{ color: avgColor }}>{avgScore}/5</div>
          <div className="stat-label">Average Mood (30d)</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>📝</div>
          <div className="stat-value" style={{ color:'#6366f1' }}>{stats?.total || 0}</div>
          <div className="stat-label">Total Check-ins</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>🏆</div>
          <div className="stat-value" style={{ color:'#10b981' }}>
            {Object.entries(stats?.moodCounts || {}).sort((a,b)=>b[1]-a[1])[0]?.[0] || '—'}
          </div>
          <div className="stat-label">Most Common Mood</div>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="card" style={{ textAlign:'center', padding:'3rem' }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>📭</div>
          <h3 style={{ fontWeight:600, marginBottom:'0.5rem' }}>No mood data yet</h3>
          <p style={{ color:'#64748b', fontSize:'0.875rem' }}>Complete your first mood check-in to see your progress charts here.</p>
        </div>
      ) : (
        <>
          {/* Line Chart */}
          <div className="card" style={{ marginBottom:'1.5rem' }}>
            <h3 style={{ fontWeight:700, marginBottom:'1.25rem' }}>📈 Mood Trend (Last 14 Days)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top:5, right:10, left:-20, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill:'#64748b', fontSize:11 }} />
                <YAxis domain={[0,5]} tick={{ fill:'#64748b', fontSize:11 }} />
                <Tooltip
                  contentStyle={{ background:'#1a1a35', border:'1px solid rgba(99,102,241,0.3)', borderRadius:'10px', color:'#f1f5f9' }}
                  formatter={(val, name) => [`Score: ${val}/5`, 'Mood']}
                />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
                  dot={{ fill:'#6366f1', strokeWidth:2, r:4 }} activeDot={{ r:6, fill:'#818cf8' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem', marginBottom:'1.5rem' }}>
            {/* Bar Chart */}
            <div className="card">
              <h3 style={{ fontWeight:700, marginBottom:'1.25rem' }}>🎭 Mood Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={moodCountData} margin={{ top:5, right:5, left:-20, bottom:5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="mood" tick={{ fill:'#64748b', fontSize:10 }} />
                  <YAxis tick={{ fill:'#64748b', fontSize:10 }} />
                  <Tooltip
                    contentStyle={{ background:'#1a1a35', border:'1px solid rgba(99,102,241,0.3)', borderRadius:'10px', color:'#f1f5f9' }}
                    formatter={(val) => [val, 'Times']}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {moodCountData.map((entry, i) => (
                      <rect key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Entries */}
            <div className="card">
              <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>📋 Recent Entries</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', maxHeight:'220px', overflowY:'auto' }}>
                {history.slice(0, 8).map((entry, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
                    padding:'0.6rem 0.75rem', background:'rgba(255,255,255,0.03)', borderRadius:'8px',
                    border:'1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                      <span>{MOOD_EMOJI[entry.mood] || '😐'}</span>
                      <span style={{ fontSize:'0.85rem', fontWeight:500, color: MOOD_COLORS[entry.mood] || '#6366f1' }}>
                        {entry.mood?.charAt(0).toUpperCase() + entry.mood?.slice(1)}
                      </span>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                      <span style={{ fontSize:'0.75rem', color:'#64748b' }}>
                        {new Date(entry.createdAt).toLocaleDateString('en-US', { month:'short', day:'numeric' })}
                      </span>
                      <span style={{ fontSize:'0.75rem', fontWeight:700, color: MOOD_COLORS[entry.mood], padding:'0.15rem 0.5rem', background:`${MOOD_COLORS[entry.mood]}22`, borderRadius:'999px' }}>
                        {entry.moodScore}/5
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI insights from last analysis */}
          {history[0]?.aiAnalysis?.suggestions?.length > 0 && (
            <div className="card">
              <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>🤖 Latest AI Insights</h3>
              <p style={{ fontSize:'0.875rem', color:'#94a3b8', marginBottom:'1rem' }}>
                Based on your most recent check-in: <strong style={{ color:'#818cf8' }}>{history[0]?.aiAnalysis?.emotionalState}</strong>
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {history[0].aiAnalysis.suggestions.map((s, i) => (
                  <div key={i} style={{ display:'flex', gap:'0.75rem', padding:'0.75rem', background:'rgba(99,102,241,0.07)', borderRadius:'10px' }}>
                    <span style={{ color:'#818cf8', fontWeight:800, fontSize:'0.85rem', flexShrink:0 }}>0{i+1}</span>
                    <p style={{ fontSize:'0.875rem', color:'#cbd5e1' }}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
