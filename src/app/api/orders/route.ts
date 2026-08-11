import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { z } from 'zod';

const orderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
      price: z.number().positive(),
      size: z.string().default('100ml'),
    })
  ),
  shippingAddress: z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
  }),
  guestEmail: z.string().email().optional(),
  paymentMethod: z.string().default('Card'),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const validated = orderSchema.parse(body);

    if (!user && !validated.guestEmail) {
      return NextResponse.json({ error: 'Email is required for guest checkout.' }, { status: 400 });
    }

    // Verify prices server-side to prevent tampering
    let calculatedTotal = 0;
    const orderItemsData = [];

    for (const item of validated.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return NextResponse.json({ error: `Product ${item.productId} not found.` }, { status: 404 });
      }

      const itemPrice = product.price;
      calculatedTotal += itemPrice * item.quantity;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: itemPrice,
        size: item.size,
      });
    }

    const shippingFormatted = `${validated.shippingAddress.street}, ${validated.shippingAddress.city}, ${validated.shippingAddress.state} ${validated.shippingAddress.postalCode}, ${validated.shippingAddress.country}`;

    const order = await prisma.order.create({
      data: {
        userId: user ? user.id : null,
        guestEmail: user ? null : validated.guestEmail,
        total: calculatedTotal,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        paymentMethod: validated.paymentMethod,
        shippingAddress: shippingFormatted,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message || 'Invalid order data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create order.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let orders;
    if (user.role === 'ADMIN') {
      orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          items: { include: { product: true } },
        },
      });
    } else {
      orders = await prisma.order.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        include: {
          items: { include: { product: true } },
        },
      });
    }

    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
