import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, Info, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Auth = () => {
  const { login, register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const res = login(email, password);
    if (res.success) {
      setSuccessMsg('Successfully logged in! Redirecting...');
      setTimeout(() => {
        if (res.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }, 1500);
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const res = register(name, email, password);
    if (res.success) {
      setSuccessMsg('Account registered! Auto-logging in...');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } else {
      setErrorMsg(res.message);
    }
  };

  // Helper to pre-fill admin credentials
  const fillAdminCredentials = () => {
    setEmail('admin@planthaven.com');
    setPassword('admin123');
  };

  return (
    <div className="fade-in" style={{
      padding: '2rem 1rem',
      maxWidth: '480px',
      margin: '0 auto',
      minHeight: '75vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      {/* Tab Selectors */}
      <div style={{
        display: 'flex',
        backgroundColor: 'rgba(10, 77, 51, 0.05)',
        padding: '0.25rem',
        borderRadius: 'var(--radius-md)',
        marginBottom: '2rem'
      }}>
        <button
          onClick={() => { setIsLoginTab(true); setErrorMsg(''); setSuccessMsg(''); }}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: 'none',
            borderRadius: 'calc(var(--radius-md) - 4px)',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all var(--transition-fast)',
            backgroundColor: isLoginTab ? 'var(--bg-card)' : 'transparent',
            color: isLoginTab ? 'var(--primary)' : 'var(--text-muted)'
          }}
        >
          {t('login')}
        </button>
        <button
          onClick={() => { setIsLoginTab(false); setErrorMsg(''); setSuccessMsg(''); }}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: 'none',
            borderRadius: 'calc(var(--radius-md) - 4px)',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all var(--transition-fast)',
            backgroundColor: !isLoginTab ? 'var(--bg-card)' : 'transparent',
            color: !isLoginTab ? 'var(--primary)' : 'var(--text-muted)'
          }}
        >
          {t('register')}
        </button>
      </div>

      {/* Main card */}
      <div className="glass" style={{
        padding: '2.5rem',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid rgba(10, 77, 51, 0.08)'
      }}>
        {errorMsg && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: '#ef4444',
            padding: '0.75rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            fontWeight: 500,
            borderLeft: '4px solid #ef4444'
          }}>
            ⚠️ {errorMsg}
          </div>
        )}

        {successMsg && (
          <div style={{
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            color: 'var(--primary)',
            padding: '0.75rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            fontSize: '0.85rem',
            fontWeight: 500,
            borderLeft: '4px solid var(--accent)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {isLoginTab ? (
          <div>
            <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogIn size={22} style={{ color: 'var(--accent)' }} />
              {t('welcomeBack')}
            </h2>
            
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '1rem' }}>
                Sign In
              </button>
            </form>

            {/* Admin Credentials Helper Badge */}
            <div className="glass" style={{
              marginTop: '2rem',
              padding: '1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.825rem',
              border: '1px dashed var(--accent)',
              backgroundColor: 'rgba(34, 197, 94, 0.02)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                <Info size={14} />
                <span>{t('adminBadge')}</span>
              </div>
              <div style={{ color: 'var(--text-muted)' }}>
                <div>{t('adminEmailLabel')}</div>
                <div>{t('adminPassLabel')}</div>
              </div>
              <button
                type="button"
                onClick={fillAdminCredentials}
                style={{
                  marginTop: '0.75rem',
                  border: 'none',
                  background: 'var(--primary)',
                  color: '#fff',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                Auto-fill Credentials
              </button>
            </div>
          </div>
        ) : (
          /* REGISTER FORM */
          <div>
            <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserPlus size={22} style={{ color: 'var(--accent)' }} />
              {t('createAccount')}
            </h2>

            <form onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="form-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '1rem' }}>
                Create Account
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
