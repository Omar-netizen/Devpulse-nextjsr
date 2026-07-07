'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ThemeToggle from '@/components/shared/ThemeToggle';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const passwordRules = (password: string) => [
  { test: password.length >= 8, text: 'At least 8 characters' },
  { test: /[A-Z]/.test(password), text: 'One uppercase letter' },
  { test: /[0-9]/.test(password), text: 'One number' },
  { test: /[!@#$%^&*]/.test(password), text: 'One special character (!@#$%^&*)' },
];

const ResetPasswordPage = () => {
  const { token } = useParams();
  const router = useRouter();
  const [password, setPassword] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    <div className="flex justify-center items-center min-h-screen bg-slate-50 dark:bg-slate-900 relative p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl w-full max-w-sm shadow-md text-slate-900 dark:text-slate-100">
        <h2 className="text-center mb-6 text-sky-500 font-bold text-2xl">Reset Password</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        {message && <p className="text-green-500 mb-4 text-center">{message} Redirecting to login...</p>}
        <form onSubmit={handleSubmit}>

          <div className="relative mb-2">
            <input
              className="w-full p-3 pr-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setShowRules(true)}
              required
            />
            <span
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 dark:text-slate-400 text-sm select-none"
            >
              {showPassword ? 'Hide' : 'Show'}
            </span>
          </div>

          {showRules && (
            <ul className="list-none p-0 mt-2 mb-4 text-xs">
              {rules.map((rule, i) => (
                <li key={i} className={`mb-1 ${rule.test ? 'text-green-500' : 'text-slate-500 dark:text-slate-400'}`}>
                  {rule.test ? '✓' : '○'} {rule.text}
                </li>
              ))}
            </ul>
          )}

          <button 
            className="w-full p-3 mt-4 bg-sky-500 hover:bg-sky-600 text-white dark:text-slate-900 border-none rounded-lg font-bold cursor-pointer transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            type="submit" disabled={loading}>
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
