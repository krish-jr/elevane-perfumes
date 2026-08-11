'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Lock, ArrowRight } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token') || '';
  const { showToast } = useToast();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast('Password reset successful. Please sign in.');
        router.push('/login');
      } else {
        showToast(data.error || 'Failed to reset password', 'error');
      }
    } catch {
      showToast('An error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-md mx-auto min-h-screen flex flex-col justify-center">
      <div className="glass-panel p-8 md:p-10 space-y-6 border border-[#C8A96B]/30 shadow-2xl">
        <div className="text-center space-y-2">
          <span className="font-serif text-3xl tracking-[0.3em] gold-gradient-text uppercase block">ÉLÉVANE</span>
          <h1 className="font-serif text-2xl text-[#F5F0E8] font-light">SET NEW PASSWORD</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">New Password</label>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Lock className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Confirm New Password</label>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Lock className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-4"
          >
            <span>{loading ? 'Resetting...' : 'Update Password'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
