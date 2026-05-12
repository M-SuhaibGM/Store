const db = require('@/utils/db.ts');
const products = require('./products.json');

async function main() {
  for (const product of products) {
    await db.product.create({
      data: product,
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });