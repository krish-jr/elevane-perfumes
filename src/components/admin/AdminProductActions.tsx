'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminProductActions({ slug }: { slug: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to permanently delete this fragrance flacon?')) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${slug}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Product deleted');
        router.refresh();
      } else {
        showToast('Failed to delete product', 'error');
      }
    } catch {
      showToast('Error deleting product', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-3">
      <Link
        href={`/admin/products/${slug}/edit`}
        className="p-1.5 text-[#F5F0E8]/70 hover:text-[#C8A96B] transition-colors"
        title="Edit Product"
      >
        <Edit className="w-4 h-4" />
      </Link>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="p-1.5 text-[#F5F0E8]/40 hover:text-red-400 transition-colors disabled:opacity-50"
        title="Delete Product"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
