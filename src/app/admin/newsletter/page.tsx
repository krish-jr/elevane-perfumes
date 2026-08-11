import React from 'react';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Mail } from 'lucide-react';

export default async function AdminNewsletterPage() {
  await requireAdmin();

  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#F5F0E8]/10 flex justify-between items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Private Dispatch List</span>
          <h1 className="font-serif text-3xl text-[#F5F0E8] font-light">NEWSLETTER SUBSCRIBERS</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#C8A96B] glass-panel px-4 py-2 border border-[#C8A96B]/30">
          <Mail className="w-4 h-4" />
          <span>{subscribers.length} Subscribers</span>
        </div>
      </div>

      <div className="glass-panel p-6 border border-[#C8A96B]/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Email Address</th>
                <th className="py-3 px-4">Subscribed Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {subscribers.map((s) => (
                <tr key={s.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-4 font-serif text-base text-[#F5F0E8]">{s.email}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/50">{new Date(s.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
