# API Testing Guide

## Using Postman or Thunder Client

### 1. Products Endpoints

#### Create Product
**Method:** POST
**URL:** http://localhost:5000/api/products
**Headers:** Content-Type: application/json
**Body:**
\`\`\`json
{
  "name": "Monitor",
  "price": 299.99,
  "stock": 8,
  "category": "Electronics"
}
\`\`\`

#### Get All Products
**Method:** GET
**URL:** http://localhost:5000/api/products

#### Get Single Product
**Method:** GET
**URL:** http://localhost:5000/api/products/[PRODUCT_ID]

#### Update Product
**Method:** PUT
**URL:** http://localhost:5000/api/products/[PRODUCT_ID]
**Body:**
\`\`\`json
{
  "stock": 25,
  "price": 349.99
}
\`\`\`

### 2. Orders Endpoints

#### Create Order (Place Order)
**Method:** POST
**URL:** http://localhost:5000/api/orders
**Headers:** Content-Type: application/json
**Body:**
\`\`\`json
{
  "items": [
    {
      "productId": "PRODUCT_ID_1",
      "quantity": 2
    },
    {
      "productId": "PRODUCT_ID_2",
      "quantity": 1
    }
  ]
}
\`\`\`

**Success Response (201):**
\`\`\`json
{
  "_id": "ORDER_ID",
  "items": [
    {
      "productId": { "name": "Laptop", "price": 999.99, ... },
      "quantity": 2,
      "price": 999.99
    }
  ],
  "totalAmount": 2099.97,
  "status": "pending",
  "createdAt": "2024-01-15T10:35:00.000Z"
}
\`\`\`

**Error Response (400):**
\`\`\`json
{
  "message": "Insufficient stock for Laptop. Available: 5, Requested: 10"
}
\`\`\`

#### Get All Orders
**Method:** GET
**URL:** http://localhost:5000/api/orders

#### Get Single Order
**Method:** GET
**URL:** http://localhost:5000/api/orders/[ORDER_ID]

#### Update Order Status
**Method:** PUT
**URL:** http://localhost:5000/api/orders/[ORDER_ID]
**Body:**
\`\`\`json
{
  "status": "confirmed"
}
\`\`\`

Valid statuses: pending, confirmed, shipped, delivered

---

## Test Cases to Verify

### Test 1: Create Order with Valid Stock
1. Get product ID from GET /api/products
2. Create order with quantity < available stock
3. Verify status 201 and order returned
4. Check GET /api/products - stock should decrease

### Test 2: Create Order with Insufficient Stock
1. Get product with low stock
2. Try to order more than available
3. Should receive 400 error with message
4. Stock should NOT change

### Test 3: Transactional Updates
1. Create product with stock: 10
2. Place order for quantity: 5
3. Verify order created and stock = 5
4. Place another order for quantity: 6 (more than remaining)
5. Should fail, stock stays at 5

---

## Sample Test Flow

\`\`\`bash
# 1. Get all products
curl http://localhost:5000/api/products

# Copy a product ID (e.g., 60d5ec49c1234567890abcde)

# 2. Place order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "60d5ec49c1234567890abcde",
        "quantity": 2
      }
    ]
  }'

# 3. Verify stock reduced
curl http://localhost:5000/api/products/60d5ec49c1234567890abcde

# 4. Get all orders
curl http://localhost:5000/api/orders

# 5. Update order status
curl -X PUT http://localhost:5000/api/orders/[ORDER_ID] \
  -H "Content-Type: application/json" \
  -d '{"status": "shipped"}'
\`\`\`
