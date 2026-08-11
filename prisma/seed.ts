import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Cleaning database...');
  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.address.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();

  console.log('Seeding users...');
  const adminPassword = await bcrypt.hash('AdminPass123!', 10);
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@elevane.com',
      name: 'ÉLÉVANE Director',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const customerPassword = await bcrypt.hash('CustomerPass123!', 10);
  const customerUser = await prisma.user.create({
    data: {
      email: 'client@elevane.com',
      name: 'Henri de Valois',
      password: customerPassword,
      role: 'CUSTOMER',
      addresses: {
        create: {
          street: '14 Rue du Faubourg Saint-Honoré',
          city: 'Paris',
          state: 'Île-de-France',
          postalCode: '75008',
          country: 'France',
          isDefault: true,
        },
      },
    },
  });

  console.log('Seeding products with unique luxury perfume photos...');
  const products = [
    {
      name: '01 — NOIR ÉCLAT',
      slug: 'noir-eclat',
      price: 185,
      stock: 45,
      fragranceFamily: 'Woody',
      shortDescription: 'A captivating nocturnal symphony of rich dark oud, warm amber, and crisp bergamot.',
      description: 'Noir Éclat embodies the mystery of midnight in Paris. Opening with sparkling Sicilian bergamot and cracked black pepper, it evolves into an opulent heart of smoked oud wood and damask rose, settled on a magnetic base of sandalwood and golden amber.',
      topNotes: 'Bergamot, Black Pepper',
      heartNotes: 'Oud, Damask Rose',
      baseNotes: 'Amber, Sandalwood, Patchouli',
      sillage: 'Strong & Intoxicating',
      longevity: '10-14 Hours',
      isFeatured: true,
      image: '/images/products/noir-eclat.jpg',
    },
    {
      name: '02 — ROSE NOCTURNE',
      slug: 'rose-nocturne',
      price: 210,
      stock: 30,
      fragranceFamily: 'Floral',
      shortDescription: 'Velvety Bulgarian rose wrapped in rare Iranian saffron and warm sensual vanilla.',
      description: 'Rose Nocturne is a romantic tribute to twilight gardens. Deep crimson Bulgarian roses harvested at dusk meet golden saffron strands and intoxicating night-blooming jasmine, lingering effortlessly with cream vanilla and amber resin.',
      topNotes: 'Bulgarian Rose, Saffron',
      heartNotes: 'Jasmine, Cardamom',
      baseNotes: 'Vanilla, Amber, Tonka Bean',
      sillage: 'Enveloping & Elegant',
      longevity: '8-12 Hours',
      isFeatured: true,
      image: '/images/products/rose-nocturne.jpg',
    },
    {
      name: '03 — VELVET OUD',
      slug: 'velvet-oud',
      price: 230,
      stock: 25,
      fragranceFamily: 'Oriental',
      shortDescription: 'Regal smoky agarwood layered with soft Tuscan leather, cardamom, and cedarwood.',
      description: 'Velvet Oud commands immediate reverence. Crafted from rare vintage Cambodian agarwood, this scent blends warm cardamom pods with rich Tuscan leather and dry cedar leaves, creating a hypnotic aura of sophisticated authority.',
      topNotes: 'Cardamom, Pink Pepper',
      heartNotes: 'Smoked Oud, Tuscan Leather',
      baseNotes: 'Cedarwood, Vetiver, White Musk',
      sillage: 'Powerful & Commanding',
      longevity: '12-16 Hours',
      isFeatured: true,
      image: '/images/products/velvet-oud.jpg',
    },
    {
      name: '04 — LUMIÈRE BLANCHE',
      slug: 'lumiere-blanche',
      price: 175,
      stock: 50,
      fragranceFamily: 'Citrus',
      shortDescription: 'Luminous sun-kissed Italian neroli, white tea leaves, and iris petal serenity.',
      description: 'Lumière Blanche radiates pure ethereal grace. Capturing early morning light breaking over Mediterranean coastlines, it opens with crisp Calabrian neroli and white tea, leading to a serene heart of Florentine iris and soft white musk.',
      topNotes: 'Calabrian Neroli, Bergamot',
      heartNotes: 'White Tea, Florentine Iris',
      baseNotes: 'White Musk, Cashmere Wood',
      sillage: 'Subtle & Luminous',
      longevity: '6-8 Hours',
      isFeatured: true,
      image: '/images/products/lumiere-blanche.jpg',
    },
    {
      name: '05 — AMBRE ROYAL',
      slug: 'ambre-royal',
      price: 195,
      stock: 40,
      fragranceFamily: 'Amber',
      shortDescription: 'Opulent molten amber, roasted tonka bean, and warm cinnamon spice warmth.',
      description: 'Ambre Royal is a warm golden elixir of timeless extravagance. A glowing core of labdanum amber is spiced with sweet Ceylon cinnamon, sun-ripened mandarin, and velvety madagascar vanilla beans.',
      topNotes: 'Cinnamon, Mandarin',
      heartNotes: 'Nutmeg, Labdanum Amber',
      baseNotes: 'Tonka Bean, Madagascar Vanilla',
      sillage: 'Warm & Radiating',
      longevity: '10-12 Hours',
      isFeatured: false,
      image: '/images/products/ambre-royal.jpg',
    },
    {
      name: '06 — SAHARA MYSTIQUE',
      slug: 'sahara-mystique',
      price: 245,
      stock: 20,
      fragranceFamily: 'Spicy',
      shortDescription: 'Smokey frankincense, rare desert roses, and pink pepper over warm sandalwood.',
      description: 'Sahara Mystique whispers secrets of desert winds and sacred incense trails. Pink pepper and burning frankincense melt into rare Moroccan cliff roses, anchored by creamy Mysore sandalwood and dark myrrh.',
      topNotes: 'Pink Pepper, Sacred Frankincense',
      heartNotes: 'Moroccan Cliff Rose, Incense',
      baseNotes: 'Mysore Sandalwood, Dark Myrrh',
      sillage: 'Mysterious & Distant',
      longevity: '12-18 Hours',
      isFeatured: false,
      image: '/images/products/sahara-mystique.jpg',
    },
  ];

  for (const p of products) {
    const createdProduct = await prisma.product.create({
      data: p,
    });

    if (p.isFeatured) {
      await prisma.review.create({
        data: {
          productId: createdProduct.id,
          userId: customerUser.id,
          rating: 5,
          title: 'Unparalleled Luxury',
          content: `An absolute masterpiece. ${p.name} has become my signature scent — people constantly stop to ask what I am wearing.`,
        },
      });
    }
  }

  console.log('Database successfully seeded with 6 unique luxury perfume photos!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
