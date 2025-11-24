# Inventory & Order Management System (MERN Stack)

A full-stack MERN application for managing product inventory and processing orders with real-time stock updates.

## Features

✅ **Product Inventory Management**
- View all products with stock levels
- Low stock indicators
- Product categorization
- Real-time stock updates

✅ **Order Management**
- Place orders with multiple products
- Real-time inventory reduction on order
- Order status tracking (Pending → Confirmed → Shipped → Delivered)
- Order history and details

✅ **Technical Highlights**
- Redux Toolkit for state management
- Async thunks for API integration
- Input validation on frontend and backend
- Transactional inventory updates
- Optimistic UI updates with cart system
- Error handling with user feedback

## Tech Stack

### Frontend
- **React 18** with Hooks and Functional Components
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** for database
- **Mongoose** for ODM
- **CORS** for cross-origin requests

## Project Structure

\`\`\`
├── client/                    # Frontend React App
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── InventoryPage.jsx
│   │   │   ├── OrderFormPage.jsx
│   │   │   └── OrderListPage.jsx
│   │   ├── slices/           # Redux slices
│   │   │   ├── productsSlice.js
│   │   │   ├── ordersSlice.js
│   │   │   └── cartSlice.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/                    # Backend Node.js App
    ├── models/               # MongoDB schemas
    │   ├── Product.js
    │   └── Order.js
    ├── routes/               # API routes
    │   ├── productRoutes.js
    │   └── orderRoutes.js
    ├── server.js
    └── package.json
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js 14+ installed
- MongoDB running locally or MongoDB Atlas account
- Git

### Backend Setup

1. **Clone the repository**
\`\`\`bash
git clone <your-repo-url>
cd server
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

3. **Create .env file**
\`\`\`bash
# server/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_management
# OR use MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_management
\`\`\`

4. **Start the backend server**
\`\`\`bash
npm run dev
# Server runs on http://localhost:5000
\`\`\`

### Frontend Setup

1. **Navigate to client directory**
\`\`\`bash
cd client
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

3. **Start the development server**
\`\`\`bash
npm run dev
# App runs on http://localhost:3000
\`\`\`

## API Documentation

### Products Endpoints

#### GET /api/products
Retrieve all products with inventory levels.

**Response:**
\`\`\`json
[
  {
    "_id": "60d5ec49c1234567890abcde",
    "name": "Laptop",
    "price": 999.99,
    "stock": 15,
    "category": "Electronics",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
\`\`\`

#### GET /api/products/:id
Retrieve a specific product.

#### POST /api/products
Create a new product.

**Request Body:**
\`\`\`json
{
  "name": "Laptop",
  "price": 999.99,
  "stock": 15,
  "category": "Electronics"
}
\`\`\`

**Response:** Returns created product object

#### PUT /api/products/:id
Update a product's details.

**Request Body:**
\`\`\`json
{
  "name": "Updated Name",
  "price": 1099.99,
  "stock": 20
}
\`\`\`

### Orders Endpoints

#### GET /api/orders
Retrieve all orders with populated product details.

**Response:**
\`\`\`json
[
  {
    "_id": "60d5ec49c1234567890abcdf",
    "items": [
      {
        "productId": { /* product object */ },
        "quantity": 2,
        "price": 999.99
      }
    ],
    "totalAmount": 1999.98,
    "status": "pending",
    "createdAt": "2024-01-15T10:35:00.000Z"
  }
]
\`\`\`

#### GET /api/orders/:id
Retrieve a specific order with details.

#### POST /api/orders
Create a new order and update inventory.

**Request Body:**
\`\`\`json
{
  "items": [
    {
      "productId": "60d5ec49c1234567890abcde",
      "quantity": 2
    }
  ]
}
\`\`\`

**Response:** Returns created order with populated product details

**Error Handling:**
- Returns 400 if insufficient stock
- Returns 404 if product not found
- Returns 400 if order has no items

#### PUT /api/orders/:id
Update order status.

**Request Body:**
\`\`\`json
{
  "status": "confirmed"
}
\`\`\`

**Valid Status Values:**
- pending
- confirmed
- shipped
- delivered

## Usage Examples

### 1. View Products
- Navigate to **Inventory** tab
- See all products with stock levels
- Low stock items (< 10) are highlighted in red

### 2. Place an Order
- Go to **Place Order** tab
- Click "Add to Cart" for desired products
- Adjust quantities in the cart
- Click "Place Order" to submit
- Inventory automatically updates in real-time
- Success message confirms order placement

### 3. Track Orders
- Visit **Orders** tab
- See all placed orders with totals
- Click "Show Items" to view order details
- Update order status using the dropdown

## Key Features Explained

### Inventory Management
- Products show current stock levels
- Low stock warning indicator for products with < 10 units
- Stock automatically reduces when orders are placed
- Real-time updates across all views

### Cart System
- Add products to cart before placing order
- Adjust quantities (with max stock validation)
- Remove items from cart
- Clear entire cart after successful order

### Order Processing
- Validates stock availability before order creation
- Reduces inventory atomically on order placement
- Tracks order through multiple status stages
- Maintains complete order history

### State Management with Redux
- **productsSlice**: Manages product inventory state
- **ordersSlice**: Handles order creation and tracking
- **cartSlice**: Manages shopping cart state
- Async thunks handle API communication

## Error Handling

### Frontend
- API errors displayed to user
- Invalid quantity inputs prevented
- Form validation before submission
- Success/error messages shown

### Backend
- Request validation on all endpoints
- Stock availability checks
- Product existence verification
- Detailed error messages returned to client

## Deployment

### Frontend (Vercel/Netlify)
\`\`\`bash
# Build the frontend
cd client
npm run build

# Deploy the dist folder to Vercel or Netlify
# Update API URL in axios calls if needed
\`\`\`

### Backend (Render/Heroku)
\`\`\`bash
# Push to GitHub
git push heroku main

# Set environment variables on hosting platform
# MONGODB_URI=<your-atlas-uri>
\`\`\`

## Testing the Application

1. **Start both servers** (backend on 5000, frontend on 3000)
2. **Create sample products** via POST /api/products or MongoDB Atlas
3. **Test inventory view** - should show all products
4. **Add items to cart** and place order
5. **Verify stock reduced** in inventory view
6. **Check orders page** for placed order
7. **Update order status** to test PUT endpoint

## Sample Seed Data

If you want to populate initial products, you can insert this via MongoDB:

\`\`\`javascript
db.products.insertMany([
  { name: "Laptop", price: 999.99, stock: 15, category: "Electronics" },
  { name: "Mouse", price: 29.99, stock: 50, category: "Accessories" },
  { name: "Keyboard", price: 79.99, stock: 30, category: "Accessories" },
  { name: "Monitor", price: 299.99, stock: 8, category: "Electronics" },
  { name: "Desk Chair", price: 199.99, stock: 12, category: "Furniture" }
])
\`\`\`

## Common Issues & Solutions

### MongoDB Connection Error
- Ensure MongoDB is running locally or Atlas connection string is correct
- Check internet connection if using Atlas
- Verify credentials in .env file

### CORS Error
- Backend CORS is enabled for all origins (http://localhost:3000)
- Ensure both servers are running
- Check API URL in frontend configuration

### Stock Not Updating
- Refresh the inventory page
- Check backend console for errors
- Verify order was successfully created

## Future Enhancements

- User authentication and authorization
- Payment integration (Stripe)
- Email notifications for orders
- Admin dashboard for product management
- Product search and filtering
- Advanced analytics and reports
- Order cancellation and refunds

## Support

For issues or questions, email: ganesh.s@mygupio.com

---

**Submission Details:**
- GitHub Repo: [Your Repository Link]
- Deployed Frontend: [Vercel/Netlify Link]
- Deployed Backend: [Render/Heroku Link]
- Assignment Duration: 3 Hours
