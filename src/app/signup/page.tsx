'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    if (!form.terms) {
      showToast('Please accept the terms of service.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.user);
        showToast('Your ÉLÉVANE account has been created.');
        router.push('/account');
        router.refresh();
      } else {
        showToast(data.error || 'Failed to create account', 'error');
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
          <h1 className="font-serif text-2xl text-[#F5F0E8] font-light">JOIN THE HOUSE</h1>
          <p className="text-xs text-[#F5F0E8]/50 font-light">Create your account to unlock private access and order tracking.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">First Name</label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                placeholder="Henri"
                className="w-full input-luxury px-3 py-3 text-xs"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Last Name</label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                placeholder="de Valois"
                className="w-full input-luxury px-3 py-3 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Email Address</label>
            <div className="relative flex items-center">
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="client@elevane.com"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Mail className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Password</label>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 6 characters"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Lock className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Confirm Password</label>
            <div className="relative flex items-center">
              <input
                type="password"
                required
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Repeat password"
                className="w-full input-luxury pl-4 pr-10 py-3 text-xs"
              />
              <Lock className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="terms"
              checked={form.terms}
              onChange={(e) => setForm({ ...form, terms: e.target.checked })}
              className="w-4 h-4 accent-[#C8A96B]"
            />
            <label htmlFor="terms" className="text-[11px] text-[#F5F0E8]/60 leading-tight">
              I accept the ÉLÉVANE privacy policy & terms of service.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-4"
          >
            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-4 border-t border-[#F5F0E8]/10 text-xs font-light text-[#F5F0E8]/60">
          <span>Already registered? </span>
          <Link href="/login" className="text-[#C8A96B] underline font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
