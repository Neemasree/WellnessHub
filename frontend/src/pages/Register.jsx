import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', university:'', yearOfStudy:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.university, form.yearOfStudy);
      navigate('/assessment');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg, #0f0f23 0%, #1a1a35 50%, #0f172a 100%)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:'1.5rem'
    }}>
      <div style={{ position:'fixed', top:'15%', right:'5%', width:'350px', height:'350px',
        background:'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', borderRadius:'50%', pointerEvents:'none' }} />

      <div className="page-enter" style={{ width:'100%', maxWidth:'480px', position:'relative', zIndex:1 }}>
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ width:'56px', height:'56px', borderRadius:'16px',
            background:'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display:'flex', alignItems:'center', justifyContent:'center',
            margin:'0 auto 1rem', boxShadow:'0 8px 30px rgba(99,102,241,0.4)' }}>
            <span style={{ fontSize:'1.5rem' }}>🌱</span>
          </div>
          <h1 style={{ fontSize:'1.75rem', fontWeight:800, color:'#f1f5f9' }}>
            Join Wellness<span className="gradient-text">Hub</span>
          </h1>
          <p style={{ color:'#64748b', marginTop:'0.25rem', fontSize:'0.875rem' }}>Start your mental wellness journey today</p>
        </div>

        <div className="card" style={{ padding:'2rem' }}>
          <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:'0.5rem' }}>Create your account</h2>
          <p style={{ color:'#64748b', fontSize:'0.875rem', marginBottom:'1.75rem' }}>Completely free. Private. Personalized.</p>

          {error && (
            <div style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:'10px',
              padding:'0.75rem 1rem', marginBottom:'1.25rem', color:'#f87171', fontSize:'0.875rem' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }}>
              <div>
                <label className="label">Full Name *</label>
                <input className="input-field" type="text" placeholder="Alex Johnson" required value={form.name} onChange={updateForm('name')} />
              </div>
              <div>
                <label className="label">Year of Study</label>
                <select className="input-field" value={form.yearOfStudy} onChange={updateForm('yearOfStudy')}
                  style={{ background:'rgba(255,255,255,0.05)', cursor:'pointer' }}>
                  <option value="">Select year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>
            </div>
            <div style={{ marginBottom:'1rem' }}>
              <label className="label">University / College</label>
              <input className="input-field" type="text" placeholder="MIT, Stanford, ..." value={form.university} onChange={updateForm('university')} />
            </div>
            <div style={{ marginBottom:'1rem' }}>
              <label className="label">Email Address *</label>
              <input className="input-field" type="email" placeholder="you@university.edu" required value={form.email} onChange={updateForm('email')} />
            </div>
            <div style={{ marginBottom:'1.5rem' }}>
              <label className="label">Password *</label>
              <input className="input-field" type="password" placeholder="At least 6 characters" required minLength={6} value={form.password} onChange={updateForm('password')} />
            </div>

            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width:'100%', padding:'0.9rem' }}>
              {loading ? <span className="spinner" style={{ width:'18px', height:'18px', borderWidth:'2px' }} /> : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign:'center', marginTop:'1.5rem', color:'#64748b', fontSize:'0.875rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'#818cf8', fontWeight:600, textDecoration:'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
