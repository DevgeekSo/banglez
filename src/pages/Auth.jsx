import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login, signup, currentUser } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/profile');
    }
  }, [currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    let result;
    if (isLogin) {
      result = login(email, password);
    } else {
      result = signup(name, email, password);
    }

    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="auth-page section-padding" style={{ marginTop: '80px', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '500px' }}>
        <div className="auth-card glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)' }}>
          <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '10px' }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--text-muted)' }}>
            {isLogin ? 'Sign in to access your account' : 'Join us to get exclusive offers'}
          </p>

          {error && (
            <div className="error-message" style={{ background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '20px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form flex flex-col" style={{ gap: '20px' }}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required={!isLogin} 
                />
              </div>
            )}
            
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <div className="auth-toggle" style={{ textAlign: 'center', marginTop: '25px' }}>
            <button 
              className="btn-outline" 
              style={{ border: 'none', background: 'transparent', color: 'var(--secondary)', fontWeight: '600', cursor: 'pointer' }}
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          font-size: 0.9rem;
        }
        .form-group input {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          font-family: var(--font-sans);
          outline: none;
          transition: border-color 0.3s;
        }
        .form-group input:focus {
          border-color: var(--secondary);
        }
        .flex-col {
          flex-direction: column;
        }
      `}</style>
    </div>
  );
};

export default Auth;
