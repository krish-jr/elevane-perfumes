'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function ForgotPasswordPage() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setSent(true);
        showToast(data.message);
      } else {
        showToast(data.error || 'Failed to request reset', 'error');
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
          <h1 className="font-serif text-2xl text-[#F5F0E8] font-light">RECOVER PASSWORD</h1>
          <p className="text-xs text-[#F5F0E8]/50 font-light">Enter your email to receive a password reset link.</p>
        </div>

        {sent ? (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-[#C8A96B] mx-auto" />
            <p className="text-xs text-[#F5F0E8]/80 leading-relaxed font-light">
              If an account is associated with <strong>{email}</strong>, instructions to reset your password have been sent.
            </p>
            <Link href="/login" className="inline-block text-xs uppercase text-[#C8A96B] tracking-widest pt-2">
              Return to Login
            </Link>
          </div>
        ) : (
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-4"
            >
              <span>{loading ? 'Sending...' : 'Send Recovery Link'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
