import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import Chatbot from './Chatbot';
import PanicButton from './PanicButton';

const NAV_ITEMS = [
  { path:'/dashboard', label:'Dashboard', icon:'🏠' },
  { path:'/mood', label:'Mood Check-in', icon:'😊' },
  { path:'/progress', label:'Progress', icon:'📊' },
  { path:'/academics', label:'Academics', icon:'📚' },
  { path:'/community', label:'Community', icon:'👥' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const moodEmoji = { great:'😄', good:'🙂', okay:'😐', sad:'😢', sick:'😷', struggling:'😰' };
  const currentEmoji = moodEmoji[user?.currentMood?.mood] || '😐';

  return (
    <div className="app-layout">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.6)', zIndex:99, display:'none' }}
          className="mobile-overlay" />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div style={{ width:'36px', height:'36px', borderRadius:'10px',
            background:'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem',
            boxShadow:'0 4px 15px rgba(99,102,241,0.4)', flexShrink:0 }}>🧠</div>
          <div>
            <div style={{ fontWeight:800, fontSize:'1.05rem', color:'#f1f5f9', lineHeight:1 }}>WellnessHub</div>
            <div style={{ fontSize:'0.65rem', color:'#64748b', marginTop:'2px' }}>AI Mental Health</div>
          </div>
        </div>

        {/* User info */}
        <div style={{ padding:'1rem 1.25rem', borderBottom:'1px solid rgba(99,102,241,0.1)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
            <div style={{ width:'38px', height:'38px', borderRadius:'50%',
              background:'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>
              {user?.name?.[0]?.toUpperCase() || '?'}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontWeight:600, fontSize:'0.85rem', color:'#f1f5f9', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.name}</div>
              <div style={{ fontSize:'0.7rem', color:'#64748b', marginTop:'1px' }}>
                Today: {currentEmoji} {user?.currentMood?.mood || 'Not checked'}
              </div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div style={{ fontSize:'0.65rem', color:'#475569', fontWeight:700, letterSpacing:'0.1em', padding:'0 0.25rem', marginBottom:'0.5rem' }}>
            NAVIGATION
          </div>
          {NAV_ITEMS.map(item => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <span style={{ fontSize:'1rem' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding:'1rem', borderTop:'1px solid rgba(99,102,241,0.1)' }}>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ width:'100%', padding:'0.6rem', fontSize:'0.8rem' }}>
            🚪 Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="main-content">
        <header className="topbar">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background:'none', border:'none', color:'#94a3b8', cursor:'pointer', fontSize:'1.25rem', display:'none' }}
            className="mobile-menu-btn">☰</button>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
            <div className="pulse-dot" />
            <span style={{ fontSize:'0.8rem', color:'#64748b' }}>AI System Active</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
            <div style={{ fontSize:'0.8rem', color:'#64748b' }}>{new Date().toLocaleDateString('en-US', { weekday:'long', month:'short', day:'numeric' })}</div>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding:'0.45rem 0.9rem', fontSize:'0.8rem' }}>
              Sign Out
            </button>
          </div>
        </header>

        <div style={{ flex:1, overflow:'auto' }}>
          <div className="page-body page-enter">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Floating Chatbot */}
      <Chatbot />

      {/* Panic Button for Emergency Help */}
      <PanicButton />
    </div>
  );
}
