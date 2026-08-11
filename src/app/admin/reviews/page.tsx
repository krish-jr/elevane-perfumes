import React from 'react';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminReviewActions from '@/components/admin/AdminReviewActions';
import { Star } from 'lucide-react';

export default async function AdminReviewsPage() {
  await requireAdmin();

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      product: { select: { name: true, slug: true } },
    },
  });

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#F5F0E8]/10">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Feedback Moderation</span>
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light">PRODUCT REVIEWS</h1>
      </div>

      <div className="glass-panel p-6 border border-[#C8A96B]/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Title & Content</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {reviews.map((r) => (
                <tr key={r.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-4 font-serif text-base text-[#F5F0E8]">{r.product.name}</td>
                  <td className="py-4 px-4">
                    <div className="flex text-[#C8A96B]">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#C8A96B]" />
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 max-w-xs">
                    <strong className="text-[#F5F0E8] block truncate">{r.title}</strong>
                    <p className="text-[11px] text-[#F5F0E8]/60 line-clamp-2">{r.content}</p>
                  </td>
                  <td className="py-4 px-4 text-[#F5F0E8]/80">{r.user?.name || r.user?.email}</td>
                  <td className="py-4 px-4 text-right">
                    <AdminReviewActions reviewId={r.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
