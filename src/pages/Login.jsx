import { useState } from 'react';
import { Eye, EyeOff, Zap, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateEmail, validatePassword } from '../utils/helpers';

export default function Login({ onSwitchToSignup }) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!validateEmail(email)) errs.email = 'Enter a valid email address';
    if (!password) errs.password = 'Password is required';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    const result = login(email, password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  const fillDemo = (role) => {
    if (role === 'admin') { setEmail('admin@erp.com'); setPassword('Admin123'); }
    else { setEmail('staff@erp.com'); setPassword('Staff123'); }
    setFieldErrors({}); setError('');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24 }}>
            🏭
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-white)', marginBottom: 6 }}>ZecSoft ERP</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Manufacturing & Textile Management System</p>
        </div>

        <div className="card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, color: 'var(--text-white)' }}>Sign In</h2>

          {error && (
            <div className="alert alert-danger" style={{ marginBottom: 16 }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => { setEmail(e.target.value); setFieldErrors(p => ({ ...p, email: '' })); }}
                style={fieldErrors.email ? { borderColor: 'var(--danger)' } : {}}
              />
              {fieldErrors.email && <div className="form-error">{fieldErrors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setFieldErrors(p => ({ ...p, password: '' })); }}
                  style={{ paddingRight: 44, ...(fieldErrors.password ? { borderColor: 'var(--danger)' } : {}) }}
                />
                <button type="button" onClick={() => setShowPass(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && <div className="form-error">{fieldErrors.password}</div>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px', marginBottom: 12 }} disabled={loading}>
              {loading ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Signing In...</> : 'Sign In'}
            </button>
          </form>

          <div className="divider" />

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textAlign: 'center', fontWeight: 600 }}>QUICK DEMO ACCESS</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }} onClick={() => fillDemo('admin')}>
                👑 Admin
              </button>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }} onClick={() => fillDemo('staff')}>
                👤 Staff
              </button>
            </div>
          </div>

          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>
            Don't have an account?{' '}
            <button onClick={onSwitchToSignup} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
              Sign Up
            </button>
          </p>
        </div>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 11, marginTop: 16 }}>
          &copy; 2025 ZecSoft ERP · Manufacturing Edition
        </p>
      </div>
    </div>
  );
}
