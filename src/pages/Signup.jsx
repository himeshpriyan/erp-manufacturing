import { useState } from 'react';
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateEmail, validatePassword } from '../utils/helpers';

export default function Signup({ onSwitchToLogin }) {
  const { signup } = useApp();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'Staff' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const passErrors = validatePassword(form.password);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!validateEmail(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (passErrors.length > 0) errs.password = passErrors[0];
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const setField = (k, v) => {
    setForm(p => ({ ...p, [k]: v }));
    setFieldErrors(p => ({ ...p, [k]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    const result = signup(form.name, form.email, form.password, form.role);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24 }}>🏭</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>ZecSoft ERP</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Create your account</p>
        </div>

        <div className="card" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: 'var(--text-white)' }}>Sign Up</h2>

          {error && <div className="alert alert-danger" style={{ marginBottom: 16 }}><AlertCircle size={16} /> {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="Your full name" value={form.name} onChange={e => setField('name', e.target.value)} style={fieldErrors.name ? { borderColor: 'var(--danger)' } : {}} />
              {fieldErrors.name && <div className="form-error">{fieldErrors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={e => setField('email', e.target.value)} style={fieldErrors.email ? { borderColor: 'var(--danger)' } : {}} />
              {fieldErrors.email && <div className="form-error">{fieldErrors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-select" value={form.role} onChange={e => setField('role', e.target.value)}>
                <option value="Admin">Admin</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="Min 6 chars, 1 uppercase, 1 number" value={form.password} onChange={e => setField('password', e.target.value)} style={{ paddingRight: 44, ...(fieldErrors.password ? { borderColor: 'var(--danger)' } : {}) }} />
                <button type="button" onClick={() => setShowPass(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && <div className="form-error">{fieldErrors.password}</div>}
              {form.password && (
                <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[['At least 6 characters', form.password.length >= 6], ['One uppercase letter', /[A-Z]/.test(form.password)], ['One number', /[0-9]/.test(form.password)]].map(([label, ok]) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: ok ? 'var(--success)' : 'var(--text-muted)' }}>
                      <CheckCircle size={11} /> {label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="Re-enter password" value={form.confirm} onChange={e => setField('confirm', e.target.value)} style={fieldErrors.confirm ? { borderColor: 'var(--danger)' } : {}} />
              {fieldErrors.confirm && <div className="form-error">{fieldErrors.confirm}</div>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }} disabled={loading}>
              {loading ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Creating Account...</> : 'Create Account'}
            </button>
          </form>

          <div className="divider" />
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>Sign In</button>
          </p>
        </div>
      </div>
    </div>
  );
}
