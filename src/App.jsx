import React from 'react';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="app-container">
      {/* Background/Main Content mimicking a University Portal */}
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '2rem'
      }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          marginBottom: '3rem'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>🎓 UniPortal</div>
          <div style={{ display: 'flex', gap: '2rem', color: 'rgba(255,255,255,0.7)' }}>
            <span>Dashboard</span>
            <span>Academics</span>
            <span>Campus Life</span>
            <span>Profile</span>
          </div>
        </nav>

        <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Welcome Back, Student
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
            Access your courses, check your grades, and stay updated with campus news.
            Need help? Use the AI assistant below.
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {['Upcoming Exams', 'Library Status', 'Tuition & Fees'].map((card, i) => (
            <div key={i} style={{
              background: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(10px)',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.05)',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>{card}</h3>
              <p style={{ color: '#94a3b8' }}>View details and recent updates regarding your {card.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </div>

      <Chatbot />
    </div>
  );
}

export default App;
