'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminReviewActions({ reviewId }: { reviewId: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/reviews?id=${reviewId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Review deleted');
        router.refresh();
      } else {
        showToast('Failed to delete review', 'error');
      }
    } catch {
      showToast('Error deleting review', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="p-1.5 text-[#F5F0E8]/40 hover:text-red-400 transition-colors disabled:opacity-50"
      title="Delete Review"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
