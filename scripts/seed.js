require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Sports",
  "Home"
];

async function main() {

  const batchSize = 5000;

  for (let batch = 0; batch < 40; batch++) {

    const products = [];

    for (let i = 0; i < batchSize; i++) {

      const date = new Date(
        Date.now() - Math.floor(Math.random() * 10000000000)
      );

      products.push({
        name: `Product ${batch * batchSize + i}`,
        category:
          categories[
            Math.floor(Math.random() * categories.length)
          ],
        price: +(Math.random() * 5000).toFixed(2),
        createdAt: date,
        updatedAt: date
      });
    }

    await prisma.product.createMany({
      data: products
    });

    console.log(
      `Inserted ${(batch + 1) * batchSize}`
    );
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });