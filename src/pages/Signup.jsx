// KIROVA.AI — Signup Page

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Building2, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button, Input, Divider } from '../components/ui';
import { useAuth } from '../store';

const PERKS = [
  'No credit card required',
  '14-day free trial',
  'Full AI Insights access',
  'Cancel anytime',
];

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', businessName: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [globalError, setGlobalError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name)         e.name         = 'Your name is required';
    if (!form.businessName) e.businessName = 'Business name is required';
    if (!form.email)        e.email        = 'Email is required';
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setGlobalError('');
    try {
      await signup(form);
      navigate('/dashboard');
    } catch (err) {
      setGlobalError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const pwStrength = form.password.length >= 12 ? 'strong' : form.password.length >= 8 ? 'medium' : form.password.length > 0 ? 'weak' : null;

  return (
    <div className="auth-layout" style={{ alignItems: 'flex-start', padding: 'var(--space-8)', gap: 'var(--space-12)', flexDirection: 'row', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="auth-bg-glow" />

      {/* Left panel */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 360, width: '100%', paddingTop: 'var(--space-12)', position: 'relative', zIndex: 1 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-10)', textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: 'var(--brand)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'var(--text-inverse)' }}>K</div>
          <span style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text-primary)' }}>KIROVA<span style={{ color: 'var(--brand)' }}>.AI</span></span>
        </Link>
        <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 'var(--space-3)', lineHeight: 1.2 }}>
          Start turning data into decisions.
        </h2>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-relaxed)', marginBottom: 'var(--space-8)' }}>
          Create your KIROVA.AI workspace and get AI-powered analytics for your business in minutes.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {PERKS.map(p => (
            <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={16} color="var(--brand)" />
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Signup card */}
      <div className="auth-card" style={{ marginTop: 'var(--space-8)', position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--fw-bold)', color: 'var(--text-primary)', marginBottom: 'var(--space-6)' }}>
          Create your account
        </h1>

        {/* Google */}
        <button
          type="button"
          id="google-signup-btn"
          style={{
            width: '100%', height: 42,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            background: 'var(--bg-surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)',
            cursor: 'pointer', transition: 'all var(--duration-fast)',
            marginBottom: 'var(--space-6)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <Divider label="or sign up with email" style={{ marginBottom: 'var(--space-6)' }} />

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {globalError && (
            <div style={{ background: 'var(--color-danger-muted)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: 'var(--text-sm)', color: 'var(--color-danger)' }}>
              {globalError}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <Input id="signup-name"     label="Your name"      type="text"  placeholder="Anubhav" icon={User}      value={form.name}         onChange={e => setForm(f => ({ ...f, name: e.target.value }))}         error={errors.name}         autoComplete="given-name" />
            <Input id="signup-business" label="Business name"  type="text"  placeholder="Acme Inc" icon={Building2} value={form.businessName}  onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))} error={errors.businessName} autoComplete="organization" />
          </div>

          <Input id="signup-email"    label="Work email"     type="email" placeholder="you@company.com" icon={Mail}  value={form.email}    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}    error={errors.email}    autoComplete="email" />

          {/* Password with strength */}
          <div className="input-wrapper">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
              <input
                id="signup-password"
                type={showPw ? 'text' : 'password'}
                className={`input-field ${errors.password ? 'input-error' : ''}`}
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                autoComplete="new-password"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="input-error-msg">{errors.password}</span>}
            {pwStrength && (
              <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                {['weak', 'medium', 'strong'].map((level, i) => {
                  const idx = ['weak','medium','strong'].indexOf(pwStrength);
                  const filled = i <= idx;
                  const color = i === 0 ? 'var(--color-danger)' : i === 1 ? 'var(--color-warning)' : 'var(--color-success)';
                  return (
                    <div key={level} style={{ flex: 1, height: 3, borderRadius: 99, background: filled ? color : 'var(--border)', transition: 'background 0.3s' }} />
                  );
                })}
                <span style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 6, alignSelf: 'center', textTransform: 'capitalize' }}>{pwStrength}</span>
              </div>
            )}
          </div>

          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            By creating an account, you agree to our{' '}
            <a href="#" style={{ color: 'var(--brand)', textDecoration: 'none' }}>Terms of Service</a>
            {' '}and{' '}
            <a href="#" style={{ color: 'var(--brand)', textDecoration: 'none' }}>Privacy Policy</a>.
          </p>

          <Button type="submit" variant="primary" size="lg" loading={loading} id="signup-submit-btn">
            {!loading && 'Create Account'}
            {!loading && <ArrowRight size={16} />}
          </Button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--brand)', fontWeight: 'var(--fw-medium)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
