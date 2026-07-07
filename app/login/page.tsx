'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import ThemeToggle from '@/components/shared/ThemeToggle';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const LoginPage = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    <div className="flex justify-center items-center min-h-screen bg-slate-50 dark:bg-slate-900 relative p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl w-full max-w-sm shadow-md text-slate-900 dark:text-slate-100">
        <h2 className="text-center mb-6 text-sky-500 font-bold text-2xl">DevPulse Login</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input 
            className="w-full p-3 mb-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
            name="email" type="email" placeholder="Email"
            value={form.email} onChange={handleChange} required />
          <input 
            className="w-full p-3 mb-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
            name="password" type="password" placeholder="Password"
            value={form.password} onChange={handleChange} required />
          <label className="flex items-center mb-4 text-sm cursor-pointer">
            <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={handleChange} className="mr-2" />
            Remember Me
          </label>
          <button 
            className="w-full p-3 bg-sky-500 hover:bg-sky-600 text-white dark:text-slate-900 border-none rounded-lg font-bold cursor-pointer transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-4 text-center">
          <Link href="/forgot-password" className="text-slate-500 dark:text-slate-400 text-sm hover:underline">
            Forgot password?
          </Link>
        </p>
        <p className="mt-2 text-center text-sm">
          No account?{' '}
          <Link href="/register" className="font-bold text-sky-600 dark:text-white hover:underline">
            Register
          </Link> 
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
