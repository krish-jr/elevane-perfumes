'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.user);
        showToast(`Welcome back, ${data.user.name || data.user.email}`);
        router.push(data.user.role === 'ADMIN' ? '/admin' : '/account');
        router.refresh();
      } else {
        showToast(data.error || 'Failed to sign in', 'error');
      }
    } catch {
      showToast('An unexpected error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-md mx-auto min-h-screen flex flex-col justify-center">
      <div className="glass-panel p-8 md:p-10 space-y-6 border border-[#C8A96B]/30 shadow-2xl">
        <div className="text-center space-y-2">
          <span className="font-serif text-3xl tracking-[0.3em] gold-gradient-text uppercase block">ÉLÉVANE</span>
          <h1 className="font-serif text-2xl text-[#F5F0E8] font-light">SIGN IN TO YOUR ACCOUNT</h1>
          <p className="text-xs text-[#F5F0E8]/50 font-light">Enter your email and password to access your private salon.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Email Address</label>
            <div className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@elevane.com"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Mail className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 font-medium">Password</label>
              <Link href="/forgot-password" className="text-[10px] uppercase text-[#C8A96B] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-4 border-t border-[#F5F0E8]/10 text-xs font-light text-[#F5F0E8]/60">
          <span>New to ÉLÉVANE? </span>
          <Link href="/signup" className="text-[#C8A96B] underline font-medium">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
