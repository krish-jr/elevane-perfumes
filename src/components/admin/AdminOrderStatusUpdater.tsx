'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';

interface Props {
  orderId: string;
  currentStatus: string;
  currentPayment: string;
}

export default function AdminOrderStatusUpdater({ orderId, currentStatus, currentPayment }: Props) {
  const router = useRouter();
  const { showToast } = useToast();
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    setLoading(true);

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        showToast(`Order status updated to ${newStatus}`);
        router.refresh();
      } else {
        showToast('Failed to update status', 'error');
      }
    } catch {
      showToast('Error updating order', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-1 text-right">
      <label className="text-[10px] uppercase tracking-widest text-[#C8A96B] font-medium block">
        Update Fulfillment Status
      </label>
      <select
        value={status}
        onChange={(e) => handleStatusChange(e.target.value)}
        disabled={loading}
        className="input-footer px-3 py-2 text-xs"
      >
        <option value="Pending">Pending</option>
        <option value="Confirmed">Confirmed</option>
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
      </select>
    </div>
  );
}
