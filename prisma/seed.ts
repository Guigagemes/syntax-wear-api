import { Client } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const client = new Client({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

const products = [
  {
    name: 'Camiseta Syntax Logo',
    slug: 'camiseta-syntax-logo',
    description: 'Camiseta premium com estampa minimalista para uso diário.',
    price: '129.90',
    sku: 'SYN-TSH-001',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 24,
    active: true,
    categoryId: 1,
  },
  {
    name: 'Jaqueta Street Tech',
    slug: 'jaqueta-street-tech',
    description: 'Jaqueta casual com acabamento resistente e visual urbano.',
    price: '349.90',
    sku: 'SYN-JKT-002',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 12,
    active: true,
    categoryId: 2,
  },
  {
    name: 'Moletom Syntax Wave',
    slug: 'moletom-syntax-wave',
    description: 'Moletom confortável com capuz e estampa em grafismo moderno.',
    price: '239.90',
    sku: 'SYN-HDW-003',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 18,
    active: true,
    categoryId: 2,
  },
  {
    name: 'Boné Code Runner',
    slug: 'bone-code-runner',
    description: 'Boné ajustável com visual esportivo e acabamento premium.',
    price: '99.90',
    sku: 'SYN-HAT-004',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1521369909026-2afc912d0f4d?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['Único']),
    stock: 30,
    active: true,
    categoryId: 3,
  },
  {
    name: 'Tênis Performance',
    slug: 'tenis-performance',
    description: 'Tênis leve para uso cotidiano com tecnologia de amortecimento.',
    price: '429.90',
    sku: 'SYN-SNE-005',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['35', '36', '37', '38', '39', '40', '41']),
    stock: 10,
    active: true,
    categoryId: 4,
  },
  {
    name: 'Polo Developer',
    slug: 'polo-developer',
    description: 'Polo premium com tecido respirável e corte moderno.',
    price: '189.90',
    sku: 'SYN-POL-006',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 20,
    active: true,
    categoryId: 1,
  },
  {
    name: 'Mochila Sync',
    slug: 'mochila-sync',
    description: 'Mochila funcional com compartimento para notebook e acessórios.',
    price: '279.90',
    sku: 'SYN-BAG-007',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['Único']),
    stock: 16,
    active: true,
    categoryId: 5,
  },
  {
    name: 'Short Urban Flex',
    slug: 'short-urban-flex',
    description: 'Short casual com stretch para conforto durante qualquer atividade.',
    price: '149.90',
    sku: 'SYN-SHO-008',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 22,
    active: true,
    categoryId: 1,
  },
  {
    name: 'Regata Night Shift',
    slug: 'regata-night-shift',
    description: 'Regata leve para clima quente com visual premium e elegante.',
    price: '119.90',
    sku: 'SYN-REG-009',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['P', 'M', 'G', 'GG']),
    stock: 26,
    active: true,
    categoryId: 1,
  },
  {
    name: 'Chinelo Dock',
    slug: 'chinelo-dock',
    description: 'Chinelo leve com sola confortável para uso diário e praia.',
    price: '89.90',
    sku: 'SYN-SLIP-010',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80'
    ]),
    sizes: JSON.stringify(['35', '36', '37', '38', '39', '40', '41']),
    stock: 28,
    active: true,
    categoryId: 4,
  },
];

async function main() {
  await client.connect();

  for (const product of products) {
    await client.query(
      `
        INSERT INTO products (name, slug, description, price, sku, images, sizes, stock, active, "categoryId", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9, $10, NOW(), NOW())
        ON CONFLICT (slug) DO UPDATE SET
          name = EXCLUDED.name,
          description = EXCLUDED.description,
          price = EXCLUDED.price,
          sku = EXCLUDED.sku,
          images = EXCLUDED.images,
          sizes = EXCLUDED.sizes,
          stock = EXCLUDED.stock,
          active = EXCLUDED.active,
          "categoryId" = EXCLUDED."categoryId",
          "updatedAt" = NOW()
      `,
      [
        product.name,
        product.slug,
        product.description,
        product.price,
        product.sku,
        product.images,
        product.sizes,
        product.stock,
        product.active,
        product.categoryId,
      ]
    );
  }

  console.log(`Seed concluído: ${products.length} produtos cadastrados.`);
  await client.end();
}

main().catch((error) => {
  console.error('Erro ao popular produtos:', error);
  process.exit(1);
});
