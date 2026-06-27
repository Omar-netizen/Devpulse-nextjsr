'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const passwordRules = (password) => [
  { test: password.length >= 8, text: 'At least 8 characters' },
  { test: /[A-Z]/.test(password), text: 'One uppercase letter' },
  { test: /[0-9]/.test(password), text: 'One number' },
  { test: /[!@#$%^&*]/.test(password), text: 'One special character (!@#$%^&*)' },
];

const RegisterPage = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const failedRules = passwordRules(form.password).filter(r => !r.test);
    if (failedRules.length > 0) return setError(failedRules[0].text);

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      login(data.user, data.accessToken);
      router.push('/');
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const rules = passwordRules(form.password);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
            <input
              style={{ ...styles.input, marginBottom: 0 }}
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              onFocus={() => setShowRules(true)}
              required
            />
            <span
              onClick={() => setShowPassword(prev => !prev)}
              style={styles.eyeToggle}
            >
              {showPassword ? 'Hide' : 'Show'}
            </span>
          </div>

          {showRules && (
            <ul style={styles.rulesList}>
              {rules.map((rule, i) => (
                <li key={i} style={{ color: rule.test ? '#4ade80' : '#94a3b8', marginBottom: '3px' }}>
                  {rule.test ? '✓' : '○'} {rule.text}
                </li>
              ))}
            </ul>
          )}

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
       <p
  style={{
    marginTop: '1.25rem',
    textAlign: 'center',
    fontSize: '0.95rem',
    color: '#d1d5db',
  }}
>
  Already have an account?{' '}
  <Link
    href="/login"
    style={{
      color: '#ffffff',
      fontWeight: 'bold',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
    }}
  >
    Login
  </Link>
</p>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0f172a' },
  card: { background: '#1e293b', padding: '2rem', borderRadius: '12px', width: '360px', color: '#f1f5f9' },
  title: { textAlign: 'center', marginBottom: '1.5rem', color: '#38bdf8' },
  input: { width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#f1f5f9', boxSizing: 'border-box' },
  button: { width: '100%', padding: '0.75rem', marginTop: '1rem', background: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  error: { color: '#f87171', marginBottom: '1rem', textAlign: 'center' },
  eyeToggle: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#64748b', fontSize: '13px', userSelect: 'none' },
  rulesList: { listStyle: 'none', padding: 0, margin: '0.5rem 0 0', fontSize: '12px' }
};

export default RegisterPage;
