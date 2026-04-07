const STRATEGIES = [
  { title:'Active Recall', emoji:'🧩', type:'Study Method', desc:'Test yourself without looking at notes. Retrieval practice is more effective than re-reading by 2x.', steps:['Cover your notes','Recall key points from memory','Check accuracy and repeat gaps'] },
  { title:'Pomodoro Technique', emoji:'🍅', type:'Time Management', desc:'Work in 25-minute focused blocks followed by 5-minute breaks. After 4 rounds, take a 20-min long break.', steps:['Set a 25-min timer','Work on one task only','Take 5-min break, then repeat'] },
  { title:'Spaced Repetition', emoji:'📅', type:'Memory', desc:'Review material at increasing intervals: 1 day, 3 days, 1 week, 2 weeks. Dramatically improves long-term retention.', steps:['Learn material today','Review after 1 day','Review at 3d, 1wk, 2wk intervals'] },
  { title:'Mind Mapping', emoji:'🌐', type:'Organization', desc:'Visually organize information with branches and connections. Engage both sides of your brain simultaneously.', steps:['Write central topic in center','Add main branches (key ideas)','Add supporting details per branch'] },
  { title:'Feynman Technique', emoji:'📖', type:'Deep Understanding', desc:'Explain a concept as if teaching it to a 5-year-old. Exposes gaps in your understanding immediately.', steps:['Choose a concept','Explain it in simple terms','Identify gaps and revise'] },
  { title:'Sleep & Recovery', emoji:'💤', type:'Wellbeing', desc:'Sleep consolidates memory and clears brain toxins. 7-9 hours dramatically outperforms all-nighters.', steps:['Maintain consistent sleep time','No screens 1hr before bed','Use a wind-down routine'] },
];

const EXAM_TIPS = [
  { icon:'⏰', tip: 'Create a revision timetable 2 weeks before exams — allocate harder subjects more time.' },
  { icon:'📝', tip: 'Practice past papers under timed conditions — familiarity reduces exam anxiety on the day.' },
  { icon:'💧', tip: 'Stay hydrated and eat regular meals. Your brain is 73% water — dehydration reduces focus by 20%.' },
  { icon:'🧘', tip: 'Spend 10 minutes in mindfulness before studying. Reduces mind-wandering during study by 35%.' },
  { icon:'👥', tip: 'Form a study group — teaching others is the most effective learning method (90% retention).' },
];

export default function Academics() {
  return (
    <div className="page-enter">
      <div style={{ marginBottom:'1.5rem' }}>
        <h1 style={{ fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Academic Support 📚</h1>
        <p style={{ color:'#64748b' }}>Evidence-based study strategies and exam preparation techniques</p>
      </div>

      {/* Motivational Banner */}
      <div className="hero-banner" style={{ marginBottom:'1.5rem' }}>
        <div style={{ position:'relative', zIndex:1 }}>
          <h2 style={{ fontSize:'1.4rem', fontWeight:700, marginBottom:'0.5rem' }}>
            🎓 Study Smarter, Not Harder
          </h2>
          <p style={{ color:'rgba(255,255,255,0.7)', fontSize:'0.9rem', maxWidth:'600px' }}>
            Academic success and mental wellness go hand in hand. These science-backed strategies will help you learn more effectively while protecting your wellbeing.
          </p>
        </div>
      </div>

      {/* Study Strategies */}
      <div style={{ marginBottom:'1.5rem' }}>
        <h2 style={{ fontWeight:700, marginBottom:'1rem', fontSize:'1.1rem' }}>🧠 Evidence-Based Study Methods</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'1rem' }}>
          {STRATEGIES.map((s, i) => (
            <div key={i} className="card">
              <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.75rem' }}>
                <span style={{ fontSize:'1.75rem' }}>{s.emoji}</span>
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{s.title}</div>
                  <div style={{ fontSize:'0.7rem', color:'#6366f1', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>{s.type}</div>
                </div>
              </div>
              <p style={{ fontSize:'0.8rem', color:'#64748b', lineHeight:1.6, marginBottom:'0.75rem' }}>{s.desc}</p>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.35rem' }}>
                {s.steps.map((step, j) => (
                  <div key={j} style={{ display:'flex', alignItems:'center', gap:'0.5rem', fontSize:'0.75rem', color:'#94a3b8' }}>
                    <span style={{ width:'16px', height:'16px', borderRadius:'50%', background:'rgba(99,102,241,0.2)',
                      display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', color:'#818cf8', fontWeight:700, flexShrink:0 }}>{j+1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Exam Tips */}
      <div>
        <h2 style={{ fontWeight:700, marginBottom:'1rem', fontSize:'1.1rem' }}>⚡ Exam Preparation Tips</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
          {EXAM_TIPS.map((t, i) => (
            <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:'1rem', padding:'1rem 1.25rem',
              background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)',
              borderRadius:'12px', transition:'all 0.2s' }}>
              <span style={{ fontSize:'1.25rem', flexShrink:0 }}>{t.icon}</span>
              <p style={{ fontSize:'0.875rem', color:'#cbd5e1', lineHeight:1.6 }}>{t.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
