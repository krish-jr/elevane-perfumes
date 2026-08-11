import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ wishlist: [] });
    }

    const wishlist = await prisma.wishlist.findMany({
      where: { userId: user.id },
      include: { product: true },
    });

    return NextResponse.json(wishlist);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch wishlist' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Please log in to save items to your wishlist.' }, { status: 401 });
    }

    const { productId } = await req.json();
    if (!productId) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId: user.id,
          productId,
        },
      },
    });

    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      return NextResponse.json({ action: 'removed', message: 'Item removed from wishlist.' });
    } else {
      const item = await prisma.wishlist.create({
        data: { userId: user.id, productId },
      });
      return NextResponse.json({ action: 'added', item, message: 'Item added to wishlist.' });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update wishlist' }, { status: 500 });
  }
}
