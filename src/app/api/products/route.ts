import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { z } from 'zod';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const family = searchParams.get('family');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort');
    const maxPrice = searchParams.get('maxPrice');

    let where: any = {};

    if (family && family !== 'all') {
      where.fragranceFamily = { equals: family };
    }

    if (featured === 'true') {
      where.isFeatured = true;
    }

    if (maxPrice) {
      where.price = { lte: parseFloat(maxPrice) };
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
        { fragranceFamily: { contains: search } },
        { topNotes: { contains: search } },
        { heartNotes: { contains: search } },
        { baseNotes: { contains: search } },
      ];
    }

    let orderBy: any = { createdAt: 'desc' };
    if (sort === 'price-low') orderBy = { price: 'asc' };
    if (sort === 'price-high') orderBy = { price: 'desc' };
    if (sort === 'name') orderBy = { name: 'asc' };

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: {
        reviews: true,
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products.' }, { status: 500 });
  }
}

const productSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  shortDescription: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().nonnegative(),
  fragranceFamily: z.string().min(1),
  topNotes: z.string().min(1),
  heartNotes: z.string().min(1),
  baseNotes: z.string().min(1),
  sillage: z.string().optional(),
  longevity: z.string().optional(),
  isFeatured: z.boolean().optional(),
  image: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const validated = productSchema.parse(body);

    const product = await prisma.product.create({
      data: validated,
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    if (error.message === 'FORBIDDEN' || error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    return NextResponse.json({ error: error.message || 'Failed to create product.' }, { status: 400 });
  }
}
