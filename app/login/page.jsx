'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const LoginPage = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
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

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>DevPulse Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} name="email" type="email" placeholder="Email"
            value={form.email} onChange={handleChange} required />
          <input style={styles.input} name="password" type="password" placeholder="Password"
            value={form.password} onChange={handleChange} required />
          <label style={styles.checkboxLabel}>
            <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={handleChange} />
            &nbsp;Remember Me
          </label>
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
  <Link href="/forgot-password" style={{ color: '#94a3b8', fontSize: '13px' }}>Forgot password?</Link>
</p>
<p style={{ marginTop: '0.5rem', textAlign: 'center' ,fontSize : '13px'}}>
  No account? <Link href="/register" style={{ color: 'white' }}>Register</Link> 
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
  checkboxLabel: { display: 'flex', alignItems: 'center', marginBottom: '1rem', fontSize: '0.9rem' },
  button: { width: '100%', padding: '0.75rem', background: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  error: { color: '#f87171', marginBottom: '1rem', textAlign: 'center' }
};

export default LoginPage;
