import { useState, useRef, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const QUICK_PROMPTS = [
  "I'm feeling anxious about exams",
  "Help me calm down right now",
  "I can't focus on studying",
  "I feel overwhelmed and stressed",
];

const SESSION_ID = `session_${Date.now()}`;

export default function Chatbot() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm MindMate, your AI wellness companion. I'm here to listen, support and guide you. How are you feeling right now?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && !minimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, minimized]);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, minimized]);

  const sendMessage = async (text) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMsg = { role: 'user', content: messageText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.slice(1).map(m => ({ role: m.role, content: m.content }));
      const { data } = await API.post('/ai/chat', {
        message: messageText,
        sessionId: SESSION_ID,
        history
      });

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        fallback: data.usingFallback
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having a moment of difficulty connecting. Please try again or use the Community page for immediate support resources.",
        timestamp: new Date(),
        error: true
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => new Date(date).toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12:true });

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: 'fixed', bottom: '1.5rem', right: '1.5rem',
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none', borderRadius: '50%',
            cursor: 'pointer', zIndex: 1000,
            boxShadow: '0 8px 30px rgba(99,102,241,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem',
            transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            animation: 'chatPulse 3s infinite'
          }}
          title="Chat with MindMate AI"
        >
          🤖
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          width: '380px',
          background: '#16213e',
          border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: '20px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          maxHeight: minimized ? '60px' : '580px',
          transition: 'max-height 0.3s cubic-bezier(0.4,0,0.2,1)',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            padding: '0.85rem 1.1rem',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            flexShrink: 0, cursor: 'pointer'
          }} onClick={() => setMinimized(!minimized)}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
              🤖
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>MindMate AI</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '6px', height: '6px', background: '#4ade80', borderRadius: '50%', display: 'inline-block' }} />
                Always here for you
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={(e) => { e.stopPropagation(); setMinimized(!minimized); }}
                style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff', width: '26px', height: '26px',
                  borderRadius: '50%', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {minimized ? '↑' : '−'}
              </button>
              <button onClick={(e) => { e.stopPropagation(); setOpen(false); }}
                style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff', width: '26px', height: '26px',
                  borderRadius: '50%', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ×
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: 0 }}>
                {messages.map((msg, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column',
                    alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                    <div style={{
                      maxWidth: '85%',
                      padding: '0.7rem 0.95rem',
                      borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: msg.role === 'user'
                        ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                        : msg.error ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.06)',
                      border: msg.role === 'assistant' ? `1px solid ${msg.error ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.08)'}` : 'none',
                      fontSize: '0.875rem',
                      color: '#f1f5f9',
                      lineHeight: 1.5,
                    }}>
                      {msg.content}
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#475569', marginTop: '0.25rem', padding: '0 0.25rem' }}>
                      {msg.role === 'assistant' && '🤖 MindMate · '}{formatTime(msg.timestamp)}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                    <div style={{ padding: '0.7rem 1rem', borderRadius: '16px 16px 16px 4px',
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '18px' }}>
                        {[0,1,2].map(j => (
                          <div key={j} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#818cf8',
                            animation: `bounce 1.2s infinite ${j * 0.2}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts */}
              {messages.length <= 2 && (
                <div style={{ padding: '0 1rem 0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {QUICK_PROMPTS.map((p, i) => (
                    <button key={i} onClick={() => sendMessage(p)}
                      style={{ fontSize: '0.7rem', padding: '0.35rem 0.65rem', borderRadius: '999px', cursor: 'pointer',
                        background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
                        color: '#a5b4fc', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>
                      {p}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', gap: '0.5rem', alignItems: 'flex-end', background: 'rgba(0,0,0,0.2)', flexShrink: 0 }}>
                <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
                  placeholder="Type your message... (Enter to send)" rows={1} disabled={loading}
                  style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px', padding: '0.6rem 0.85rem', color: '#f1f5f9', fontSize: '0.875rem',
                    fontFamily: 'Inter, sans-serif', resize: 'none', outline: 'none', minHeight: '38px', maxHeight: '100px',
                    overflowY: 'auto', lineHeight: 1.4 }} />
                <button onClick={() => sendMessage()} disabled={!input.trim() || loading}
                  style={{ width: '38px', height: '38px', borderRadius: '50%', flexShrink: 0,
                    background: input.trim() && !loading ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                    border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
                    transition: 'all 0.2s', boxShadow: input.trim() && !loading ? '0 4px 15px rgba(99,102,241,0.4)' : 'none' }}>
                  {loading ? '⏳' : '➤'}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <style>{`
        @keyframes chatPulse {
          0%, 100% { box-shadow: 0 8px 30px rgba(99,102,241,0.5); }
          50% { box-shadow: 0 8px 40px rgba(99,102,241,0.8); }
        }
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  );
}
