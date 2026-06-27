'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const passwordRules = (password) => [
  { test: password.length >= 8, text: 'At least 8 characters' },
  { test: /[A-Z]/.test(password), text: 'One uppercase letter' },
  { test: /[0-9]/.test(password), text: 'One number' },
  { test: /[!@#$%^&*]/.test(password), text: 'One special character (!@#$%^&*)' },
];

const ResetPasswordPage = () => {
  const { token } = useParams();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const failedRules = passwordRules(password).filter(r => !r.test);
    if (failedRules.length > 0) return setError(failedRules[0].text);

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      setMessage(data.message);
      setTimeout(() => router.push('/login'), 2000);
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const rules = passwordRules(password);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Reset Password</h2>
        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message} Redirecting to login...</p>}
        <form onSubmit={handleSubmit}>

          <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
            <input
              style={{ ...styles.input, marginBottom: 0 }}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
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
  success: { color: '#4ade80', marginBottom: '1rem', textAlign: 'center' },
  eyeToggle: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#64748b', fontSize: '13px', userSelect: 'none' },
  rulesList: { listStyle: 'none', padding: 0, margin: '0.5rem 0 0', fontSize: '12px' }
};

export default ResetPasswordPage;
