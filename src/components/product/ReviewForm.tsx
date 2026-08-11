'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';

interface ReviewFormProps {
  productId: string;
  onSuccess?: () => void;
}

export default function ReviewForm({ productId, onSuccess }: ReviewFormProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Please log in to submit a review', 'info');
      return;
    }

    if (!title.trim() || content.trim().length < 10) {
      showToast('Please write a valid title and review (at least 10 characters).', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, rating, title, content }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast('Your review has been submitted successfully.');
        setTitle('');
        setContent('');
        setRating(5);
        if (onSuccess) onSuccess();
      } else {
        showToast(data.error || 'Failed to submit review', 'error');
      }
    } catch {
      showToast('An error occurred. Please try again.', 'error');
    } fontFinally: {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-xs text-[#F5F0E8]/70 tracking-wider">
          Please <a href="/login" className="text-[#C8A96B] underline">log in</a> to share your review of this fragrance.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20">
      <h4 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">Write a Review</h4>

      <div>
        <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">
          Rating
        </label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1 focus:outline-none transition-transform hover:scale-110"
            >
              <Star
                className={`w-6 h-6 ${
                  (hoverRating || rating) >= star
                    ? 'text-[#C8A96B] fill-[#C8A96B]'
                    : 'text-[#F5F0E8]/20'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">
          Review Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Unparalleled Elegance & Longevity"
          required
          className="w-full input-luxury px-4 py-3 text-xs"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">
          Your Experience
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          placeholder="Describe how the fragrance develops, its sillage, and emotional resonance..."
          required
          className="w-full input-luxury px-4 py-3 text-xs resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-all disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
