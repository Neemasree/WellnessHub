import { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function PanicButton() {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  const [activated, setActivated] = useState(false);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [showAddContact, setShowAddContact] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'friend',
    phone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);

  // Fetch emergency contacts
  useEffect(() => {
    if (showModal && !emergencyContacts.length) {
      fetchContacts();
    }
  }, [showModal]);

  const fetchContacts = async () => {
    try {
      const { data } = await API.get('/emergency-contacts');
      setEmergencyContacts(data.contacts || []);
    } catch (err) {
      console.error('Error fetching contacts:', err);
    }
  };

  const emergencyResources = [
    {
      id: 'lifeline',
      title: '🆘 National Suicide Prevention Lifeline',
      number: '988',
      description: 'Free, confidential support 24/7 (US)',
      action: 'tel:988'
    },
    {
      id: 'international',
      title: '🌍 International Association for Suicide Prevention',
      number: 'Visit Website',
      description: 'Crisis centers worldwide',
      action: () => window.open('https://www.iasp.info/resources/Crisis_Centres/')
    },
    {
      id: 'emergency',
      title: '🚑 Emergency Services',
      number: '911 (US)',
      description: 'For immediate life-threatening situations',
      action: 'tel:911'
    }
  ];

  const handleAddContact = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please enter name and phone number');
      return;
    }

    setLoading(true);
    try {
      const { data } = await API.post('/emergency-contacts', formData);
      setEmergencyContacts([...emergencyContacts, data.contact]);
      setFormData({ name: '', relationship: 'friend', phone: '', email: '' });
      setShowAddContact(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding contact');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (!window.confirm('Remove this contact?')) return;

    try {
      await API.delete(`/emergency-contacts/${contactId}`);
      setEmergencyContacts(emergencyContacts.filter(c => c._id !== contactId));
    } catch (err) {
      alert('Error removing contact');
    }
  };

  const handlePanicActivation = async () => {
    setIsActivating(true);
    try {
      await API.post('/ai/panic-button', {
        userId: user?._id,
        timestamp: new Date(),
        userName: user?.name
      });

      setActivated(true);
      setTimeout(() => {
        setActivated(false);
        setShowModal(false);
      }, 3000);
    } catch (err) {
      console.error('Error activating panic button:', err);
    } finally {
      setIsActivating(false);
    }
  };

  return (
    <>
      {/* Panic Button - Always Visible */}
      <button
        onClick={() => setShowModal(true)}
        title="Emergency Help - Panic Button"
        style={{
          position: 'fixed',
          bottom: '7.5rem',
          right: '1.5rem',
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
          border: '3px solid rgba(255,255,255,0.3)',
          borderRadius: '50%',
          cursor: 'pointer',
          zIndex: 999,
          boxShadow: '0 8px 30px rgba(239,68,68,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          animation: 'panicPulse 1.5s infinite',
          fontWeight: 'bold'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(239,68,68,0.8)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(239,68,68,0.6)';
        }}
      >
        🆘
      </button>

      {/* Emergency Modal */}
      {showModal && (
        <div
          onClick={() => !isActivating && !activated && setShowModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            backdropFilter: 'blur(4px)'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#16213e',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '550px',
              width: '90%',
              maxHeight: '85vh',
              overflowY: 'auto',
              border: '2px solid #ef4444',
              boxShadow: '0 25px 60px rgba(239,68,68,0.4)',
              animation: 'modalSlideIn 0.3s cubic-bezier(0.4,0,0.2,1)'
            }}
          >
            {activated ? (
              <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h2 style={{ color: '#4ade80', marginBottom: '0.5rem', fontSize: '1.3rem' }}>
                  Help is on the way!
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
                  Resources have been activated. Please reach out to someone you trust or contact one of the emergency services below.
                </p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🆘</div>
                  <h2 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.3rem', fontWeight: 'bold' }}>
                    Emergency Help
                  </h2>
                  <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
                    Are you in crisis? Get immediate support right now.
                  </p>
                </div>

                {/* My Close Ones Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem', fontWeight: '600', margin: 0 }}>
                      👥 My Close Ones ({emergencyContacts.length})
                    </h3>
                    <button
                      onClick={() => setShowAddContact(!showAddContact)}
                      style={{
                        background: 'rgba(99,102,241,0.2)',
                        border: '1px solid rgba(99,102,241,0.5)',
                        color: '#a5b4fc',
                        padding: '0.35rem 0.65rem',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(99,102,241,0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(99,102,241,0.2)';
                      }}
                    >
                      {showAddContact ? '✕ Cancel' : '+ Add'}
                    </button>
                  </div>

                  {/* Add Contact Form */}
                  {showAddContact && (
                    <form onSubmit={handleAddContact} style={{
                      background: 'rgba(99,102,241,0.1)',
                      border: '1px solid rgba(99,102,241,0.2)',
                      borderRadius: '12px',
                      padding: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.6rem',
                          marginBottom: '0.75rem',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#f1f5f9',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box'
                        }}
                      />
                      <input
                        type="tel"
                        placeholder="Phone (e.g., +1-555-0123)"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.6rem',
                          marginBottom: '0.75rem',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#f1f5f9',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box'
                        }}
                      />
                      <input
                        type="email"
                        placeholder="Email (optional)"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.6rem',
                          marginBottom: '0.75rem',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#f1f5f9',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box'
                        }}
                      />
                      <select
                        value={formData.relationship}
                        onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.6rem',
                          marginBottom: '0.75rem',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#f1f5f9',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="friend">Friend</option>
                        <option value="family">Family</option>
                        <option value="partner">Partner</option>
                        <option value="counselor">Counselor</option>
                        <option value="mentor">Mentor</option>
                        <option value="other">Other</option>
                      </select>
                      <button
                        type="submit"
                        disabled={loading}
                        style={{
                          width: '100%',
                          padding: '0.6rem',
                          background: loading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          cursor: loading ? 'not-allowed' : 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {loading ? '⏳ Adding...' : '✓ Add Contact'}
                      </button>
                    </form>
                  )}

                  {/* Contacts List */}
                  {emergencyContacts.length > 0 ? (
                    <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                      {emergencyContacts.map((contact) => (
                        <div
                          key={contact._id}
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(99,102,241,0.2)',
                            borderRadius: '10px',
                            padding: '0.75rem',
                            marginBottom: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem'
                          }}
                        >
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ color: '#f1f5f9', fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                              {contact.name}
                            </div>
                            <div style={{ color: '#cbd5e1', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                              {contact.relationship.charAt(0).toUpperCase() + contact.relationship.slice(1)}
                            </div>
                            <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                              {contact.phone}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                            <button
                              onClick={() => window.location.href = `tel:${contact.phone}`}
                              title="Call"
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'rgba(34,197,94,0.2)',
                                border: '1px solid rgba(34,197,94,0.4)',
                                color: '#86efac',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(34,197,94,0.3)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(34,197,94,0.2)';
                              }}
                            >
                              📞
                            </button>
                            {contact.email && (
                              <button
                                onClick={() => window.location.href = `mailto:${contact.email}`}
                                title="Email"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '50%',
                                  background: 'rgba(59,130,246,0.2)',
                                  border: '1px solid rgba(59,130,246,0.4)',
                                  color: '#93c5fd',
                                  cursor: 'pointer',
                                  fontSize: '0.9rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = 'rgba(59,130,246,0.3)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'rgba(59,130,246,0.2)';
                                }}
                              >
                                ✉️
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteContact(contact._id)}
                              title="Remove"
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'rgba(239,68,68,0.2)',
                                border: '1px solid rgba(239,68,68,0.4)',
                                color: '#fca5a5',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(239,68,68,0.3)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(239,68,68,0.2)';
                              }}
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '10px',
                      padding: '1rem',
                      textAlign: 'center',
                      color: '#94a3b8',
                      fontSize: '0.9rem'
                    }}>
                      No contacts added yet. Add someone you trust! 💙
                    </div>
                  )}
                </div>

                {/* Professional Resources */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem', fontWeight: '600', marginBottom: '0.75rem' }}>
                    🆘 Professional Help (Available 24/7)
                  </h3>
                  <div style={{ 
                    maxHeight: '250px', 
                    overflowY: 'auto'
                  }}>
                    {emergencyResources.map((resource) => (
                      <div
                        key={resource.id}
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(239,68,68,0.2)',
                          borderRadius: '12px',
                          padding: '1rem',
                          marginBottom: '0.75rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
                          e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                          e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)';
                        }}
                        onClick={() => {
                          if (typeof resource.action === 'string') {
                            window.location.href = resource.action;
                          } else {
                            resource.action();
                          }
                        }}
                      >
                        <div style={{ color: '#f1f5f9', fontWeight: '600', marginBottom: '0.25rem', fontSize: '0.95rem' }}>
                          {resource.title}
                        </div>
                        <div style={{ color: '#ef4444', fontWeight: 'bold', marginBottom: '0.25rem', fontSize: '1rem' }}>
                          {resource.number}
                        </div>
                        <div style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>
                          {resource.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                {!isActivating && (
                  <>
                    <button
                      onClick={handlePanicActivation}
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        marginBottom: '0.75rem',
                        transition: 'all 0.2s',
                        boxShadow: '0 4px 15px rgba(239,68,68,0.4)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(239,68,68,0.6)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(239,68,68,0.4)';
                      }}
                    >
                      🆘 Activate Emergency Help
                    </button>

                    <button
                      onClick={() => setShowModal(false)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: 'rgba(255,255,255,0.1)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '12px',
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                      }}
                    >
                      Close
                    </button>
                  </>
                )}

                {isActivating && (
                  <div style={{ textAlign: 'center', color: '#cbd5e1' }}>
                    <div style={{
                      display: 'inline-block',
                      width: '30px',
                      height: '30px',
                      border: '3px solid rgba(255,255,255,0.2)',
                      borderTopColor: '#ef4444',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite'
                    }} />
                    <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
                      Activating emergency resources...
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes panicPulse {
          0%, 100% {
            box-shadow: 0 8px 30px rgba(239,68,68,0.6);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 8px 40px rgba(239,68,68,0.9);
            transform: scale(1.05);
          }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
