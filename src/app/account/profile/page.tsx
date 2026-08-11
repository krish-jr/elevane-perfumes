'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });

      if (res.ok) {
        await refreshUser();
        showToast('Profile information updated');
      } else {
        showToast('Failed to update profile', 'error');
      }
    } catch {
      showToast('An error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#F5F0E8]/10">
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light uppercase tracking-wider">PROFILE INFORMATION</h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light mt-1">Manage your account details and correspondence email.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-6 max-w-xl border border-[#C8A96B]/20">
        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-all disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
}
