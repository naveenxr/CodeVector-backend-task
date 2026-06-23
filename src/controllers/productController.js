const prisma = require("../prisma");

exports.getProducts = async (req, res) => {

  const limit = parseInt(req.query.limit) || 20;

  const category = req.query.category;

  const cursor = req.query.cursor;

  let where = {};

  if (category) {
    where.category = category;
  }

  let products;

  if (!cursor) {

    products = await prisma.product.findMany({
      where,
      take: limit,
      orderBy: [
        { createdAt: "desc" },
        { id: "desc" }
      ]
    });

  } else {

    const decoded = JSON.parse(
      Buffer.from(cursor, "base64").toString()
    );

    products = await prisma.product.findMany({
      where: {
        ...where,
        OR: [
          {
            createdAt: {
              lt: new Date(decoded.createdAt)
            }
          },
          {
            createdAt: new Date(decoded.createdAt),
            id: {
              lt: decoded.id
            }
          }
        ]
      },
      take: limit,
      orderBy: [
        { createdAt: "desc" },
        { id: "desc" }
      ]
    });
  }

  let nextCursor = null;

  if (products.length > 0) {

    const last = products[products.length - 1];

    nextCursor = Buffer.from(
      JSON.stringify({
        id: last.id.toString(),
        createdAt: last.createdAt
      })
    ).toString("base64");
  }

  const safeProducts = products.map(product => ({
  ...product,
  id: product.id.toString()
}));

res.json({
  count: safeProducts.length,
  nextCursor,
  products: safeProducts
});
};