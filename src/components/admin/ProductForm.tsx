'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/lib/types';
import { useToast } from '@/context/ToastContext';

interface ProductFormProps {
  initialProduct?: Product;
}

export default function ProductForm({ initialProduct }: ProductFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: initialProduct?.name || '',
    slug: initialProduct?.slug || '',
    price: initialProduct?.price || 195,
    stock: initialProduct?.stock || 50,
    fragranceFamily: initialProduct?.fragranceFamily || 'Woody',
    shortDescription: initialProduct?.shortDescription || '',
    description: initialProduct?.description || '',
    topNotes: initialProduct?.topNotes || '',
    heartNotes: initialProduct?.heartNotes || '',
    baseNotes: initialProduct?.baseNotes || '',
    sillage: initialProduct?.sillage || 'Intense',
    longevity: initialProduct?.longevity || '10-14 Hours',
    isFeatured: initialProduct?.isFeatured || false,
    image: initialProduct?.image || '/images/products/noir-eclat.jpg',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = initialProduct
        ? `/api/products/${initialProduct.slug}`
        : '/api/products';
      const method = initialProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        showToast(initialProduct ? 'Product updated successfully' : 'Product created successfully');
        router.push('/admin/products');
        router.refresh();
      } else {
        showToast(data.error || 'Failed to save product', 'error');
      }
    } catch {
      showToast('An unexpected error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-6 max-w-4xl border border-[#C8A96B]/20">
      <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">
        {initialProduct ? 'Edit Fragrance' : 'Create New Fragrance'}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Slug</label>
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Price ($)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Stock</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Fragrance Family</label>
          <select
            name="fragranceFamily"
            value={formData.fragranceFamily}
            onChange={handleChange}
            className="w-full input-luxury px-4 py-3 text-xs"
          >
            <option value="Woody">Woody</option>
            <option value="Floral">Floral</option>
            <option value="Oriental">Oriental</option>
            <option value="Citrus">Citrus</option>
            <option value="Amber">Amber</option>
            <option value="Spicy">Spicy</option>
          </select>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Image URL</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Top Notes</label>
          <input
            type="text"
            name="topNotes"
            value={formData.topNotes}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Heart Notes</label>
          <input
            type="text"
            name="heartNotes"
            value={formData.heartNotes}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Base Notes</label>
          <input
            type="text"
            name="baseNotes"
            value={formData.baseNotes}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Short Description</label>
          <input
            type="text"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            required
            className="w-full input-luxury px-4 py-3 text-xs"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">Full Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            required
            className="w-full input-luxury px-4 py-3 text-xs resize-none"
          />
        </div>

        <div className="flex items-center gap-3 md:col-span-2 pt-2">
          <input
            type="checkbox"
            id="isFeatured"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
            className="w-4 h-4 accent-[#C8A96B]"
          />
          <label htmlFor="isFeatured" className="text-xs uppercase tracking-widest text-[#F5F0E8]">
            Set as Featured Perfume
          </label>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-all disabled:opacity-50"
        >
          {loading ? 'Saving...' : initialProduct ? 'Update Product' : 'Create Product'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="px-6 py-3 border border-[#F5F0E8]/20 text-[#F5F0E8] text-xs font-medium uppercase tracking-widest hover:border-[#C8A96B] transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
