# Product Pagination API

## Features

- 200,000 generated products
- PostgreSQL database
- Cursor-based pagination
- Category filtering
- Prisma ORM
- Indexed queries
- Consistent pagination during data changes

## Endpoints

GET /products
GET /products?limit=10
GET /products?category=Electronics
GET /products?cursor=<cursor>

GET /health
