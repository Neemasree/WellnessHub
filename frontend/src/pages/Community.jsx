const RESOURCES = [
  { title:'Vandrevala Foundation', number:'1860-2662-345', available:'24/7', type:'Crisis Helpline', icon:'📞', color:'#ef4444' },
  { title:'iCall (TISS)', number:'+91-9152987821', available:'Mon-Sat 8am-10pm', type:'Counseling', icon:'🧠', color:'#6366f1' },
  { title:'Snehi', number:'+91-44-24640050', available:'24/7', type:'Emotional Support', icon:'💛', color:'#f59e0b' },
  { title:'Aasra', number:'+91-22-27546669', available:'24/7', type:'Crisis & Suicide Prevention', icon:'🆘', color:'#ef4444' },
];

const TIPS = [
  { title:'5-4-3-2-1 Grounding', emoji:'🌱', desc:'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste. Brings you back to the present moment.' },
  { title:'Box Breathing', emoji:'🌬️', desc:'Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Repeat 4 cycles. Activates your parasympathetic nervous system.' },
  { title:'Progressive Muscle Relaxation', emoji:'💪', desc:'Slowly tense then relax each muscle group from feet to head. Releases physical tension linked to anxiety.' },
  { title:'Cognitive Reframing', emoji:'🔄', desc:'Ask: "Is this thought a fact or a feeling? What would I tell a friend?" Challenge negative automatic thoughts.' },
  { title:'Physical Movement', emoji:'🏃', desc:'Even 10 minutes of movement releases endorphins. A walk, stretch or dance break can shift your emotional state.' },
  { title:'Gratitude Journaling', emoji:'📓', desc:'Write 3 specific things you are grateful for today. Trains your brain to notice positive experiences.' },
];

export default function Community() {
  return (
    <div className="page-enter">
      <div style={{ marginBottom:'1.5rem' }}>
        <h1 style={{ fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Community & Support 👥</h1>
        <p style={{ color:'#64748b' }}>Emergency resources and wellness techniques for when you need help most</p>
      </div>

      {/* Emergency Banner */}
      <div style={{
        background:'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))',
        border:'1px solid rgba(239,68,68,0.3)',
        borderRadius:'16px', padding:'1.5rem', marginBottom:'1.5rem',
        display:'flex', alignItems:'center', gap:'1rem'
      }}>
        <span style={{ fontSize:'2.5rem', flexShrink:0 }}>🆘</span>
        <div>
          <h2 style={{ fontWeight:700, color:'#f87171', marginBottom:'0.25rem' }}>In Crisis or Emergency?</h2>
          <p style={{ color:'#94a3b8', fontSize:'0.875rem' }}>
            If you are in immediate danger, call <strong style={{ color:'#f87171' }}>112</strong> (emergency services) or go to your nearest hospital.
            You are not alone. Help is available 24/7.
          </p>
        </div>
      </div>

      {/* Helplines */}
      <div style={{ marginBottom:'1.5rem' }}>
        <h2 style={{ fontWeight:700, marginBottom:'1rem', fontSize:'1.1rem' }}>📞 Mental Health Helplines</h2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
          {RESOURCES.map((r, i) => (
            <div key={i} className="card" style={{ border:`1px solid ${r.color}33`, background:`${r.color}08` }}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:'1rem' }}>
                <div style={{ fontSize:'1.75rem', flexShrink:0 }}>{r.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, marginBottom:'0.25rem' }}>{r.title}</div>
                  <div style={{ fontSize:'0.7rem', color:'#64748b', marginBottom:'0.5rem', textTransform:'uppercase', letterSpacing:'0.05em' }}>{r.type}</div>
                  <a href={`tel:${r.number}`} style={{ fontSize:'1rem', fontWeight:700, color: r.color, textDecoration:'none' }}>{r.number}</a>
                  <div style={{ fontSize:'0.75rem', color:'#64748b', marginTop:'0.25rem' }}>⏰ {r.available}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wellness Techniques */}
      <div>
        <h2 style={{ fontWeight:700, marginBottom:'1rem', fontSize:'1.1rem' }}>🧘 Self-Help Techniques</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'1rem' }}>
          {TIPS.map((tip, i) => (
            <div key={i} className="card" style={{ cursor:'default' }}>
              <div style={{ fontSize:'2rem', marginBottom:'0.75rem' }}>{tip.emoji}</div>
              <h3 style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:'0.5rem' }}>{tip.title}</h3>
              <p style={{ fontSize:'0.8rem', color:'#64748b', lineHeight:1.6 }}>{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
