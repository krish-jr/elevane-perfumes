import React from 'react';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ProductForm from '@/components/admin/ProductForm';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { slug: id },
  });

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <ProductForm initialProduct={product} />
    </div>
  );
}
