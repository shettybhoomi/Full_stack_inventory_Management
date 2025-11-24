# GUPIO MERN Assignment - Complete Setup Guide

## Quick Start (5 Minutes)

### Step 1: Clone Repository
\`\`\`bash
git clone <your-repo-link>
cd <repo-folder>
\`\`\`

### Step 2: Backend Setup
\`\`\`bash
cd server
npm install

# Create .env file
touch .env
# Add: MONGODB_URI=mongodb://localhost:27017/inventory_management
# Or use MongoDB Atlas: mongodb+srv://user:pass@cluster.mongodb.net/db

# Start backend
npm run dev
# Runs on http://localhost:5000
\`\`\`

### Step 3: Frontend Setup (New Terminal)
\`\`\`bash
cd client
npm install
npm run dev
# Runs on http://localhost:3000
\`\`\`

### Step 4: Add Sample Data
Open MongoDB client and run:
\`\`\`javascript
db.products.insertMany([
  { name: "Laptop", price: 999.99, stock: 15, category: "Electronics" },
  { name: "Mouse", price: 29.99, stock: 50, category: "Accessories" },
  { name: "Keyboard", price: 79.99, stock: 30, category: "Accessories" },
  { name: "Monitor", price: 299.99, stock: 8, category: "Electronics" },
  { name: "Desk Chair", price: 199.99, stock: 12, category: "Furniture" }
])
\`\`\`

### Step 5: Test the App
1. Visit http://localhost:3000
2. Go to Inventory tab - see all products
3. Go to Place Order - add items to cart
4. Submit order - inventory updates automatically
5. Go to Orders - see placed orders

---

## Detailed Setup

### Prerequisites Check
- Node.js v14+: \`node -v\`
- npm v6+: \`npm -v\`
- MongoDB running locally or MongoDB Atlas account

### MongoDB Setup

#### Option A: Local MongoDB
\`\`\`bash
# Install MongoDB Community Edition
# macOS (Homebrew):
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Windows: Download from mongodb.com/download/community

# Verify connection:
mongosh
# Should connect to mongodb://localhost:27017
\`\`\`

#### Option B: MongoDB Atlas (Cloud)
1. Go to mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster
4. Get connection string
5. Copy to server/.env: \`MONGODB_URI=mongodb+srv://...\`

### Backend Installation

\`\`\`bash
cd server
npm install

# File structure created:
# server/
# ├── models/
# │   ├── Product.js
# │   └── Order.js
# ├── routes/
# │   ├── productRoutes.js
# │   └── orderRoutes.js
# ├── server.js
# ├── package.json
# └── .env

# Start server
npm run dev

# Check at http://localhost:5000/health
# Should return: {"message": "Server is running"}
\`\`\`

### Frontend Installation

\`\`\`bash
cd client
npm install

# File structure created:
# client/
# ├── src/
# │   ├── pages/
# │   ├── slices/
# │   ├── App.jsx
# │   ├── main.jsx
# │   ├── index.css
# │   └── store.js
# ├── vite.config.js
# ├── tailwind.config.js
# ├── package.json
# └── index.html

# Start frontend
npm run dev

# Open http://localhost:3000
\`\`\`

---

## Workflow Demonstration

### 1. View Inventory
**URL:** http://localhost:3000
**Expected:**
- All products displayed in cards
- Low stock items marked in red
- Current stock quantities shown

### 2. Add Products to Cart
**URL:** http://localhost:3000/place-order
**Steps:**
1. Click "Add to Cart" on any product
2. Item appears in Order Summary
3. Out of stock items disabled

### 3. Place Order
**Steps:**
1. Adjust quantities in cart
2. Click "Place Order"
3. Success message appears
4. Cart clears automatically
5. Inventory reduces on Inventory page

### 4. Verify Inventory Update
**URL:** http://localhost:3000
1. Return to Inventory tab
2. Check product stock decreased
3. Confirms transactional update worked

### 5. Track Order Status
**URL:** http://localhost:3000/orders
1. See all placed orders
2. Click "Show Items" to see details
3. Change status: Pending → Confirmed → Shipped → Delivered

---

## API Testing with cURL

### Test Backend Health
\`\`\`bash
curl http://localhost:5000/health
# Response: {"message":"Server is running"}
\`\`\`

### Get All Products
\`\`\`bash
curl http://localhost:5000/api/products
\`\`\`

### Create Product
\`\`\`bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "USB Cable",
    "price": 9.99,
    "stock": 100,
    "category": "Accessories"
  }'
\`\`\`

### Place Order
\`\`\`bash
# First get a product ID from GET /api/products

curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "PRODUCT_ID_HERE",
        "quantity": 2
      }
    ]
  }'
\`\`\`

### Get All Orders
\`\`\`bash
curl http://localhost:5000/api/orders
\`\`\`

### Update Order Status
\`\`\`bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID_HERE \
  -H "Content-Type: application/json" \
  -d '{"status": "confirmed"}'
\`\`\`

---

## Deployment

### Frontend Deployment (Vercel)
\`\`\`bash
cd client
npm run build

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
# Select defaults and deploy
\`\`\`

**Update Backend URL:**
1. Get backend deployment URL
2. Update Vite proxy in \`vite.config.js\`
3. Update axios baseURL if needed
4. Redeploy to Vercel

### Backend Deployment (Render)
1. Push code to GitHub
2. Go to render.com
3. Create new Web Service
4. Connect GitHub repo
5. Set environment variables
6. Deploy

**Environment Variables on Render:**
- \`MONGODB_URI\`: Your MongoDB Atlas connection string
- \`PORT\`: 5000 (usually auto-assigned)

---

## Troubleshooting

### Issue: MongoDB Connection Error
**Solution:**
- Verify MongoDB is running: \`mongosh\`
- Check MONGODB_URI in .env
- For Atlas, whitelist your IP address

### Issue: CORS Error
**Solution:**
- Both servers must be running
- Frontend on :3000, Backend on :5000
- Check vite.config.js proxy settings

### Issue: Stock Not Updating
**Solution:**
- Refresh inventory page manually
- Check browser console for API errors
- Verify order creation was successful

### Issue: Products Not Showing
**Solution:**
- Add sample data to MongoDB
- Verify backend is running (\`/health\` endpoint)
- Check browser Network tab for API calls

---

## Redux Store Structure

\`\`\`javascript
store: {
  products: {
    items: [],        // All products from DB
    loading: false,   // API loading state
    error: null       // Error messages
  },
  orders: {
    items: [],        // All orders from DB
    loading: false,   // API loading state
    error: null,      // Error messages
    successMessage: null  // Order success feedback
  },
  cart: {
    items: []         // Current cart items
  }
}
\`\`\`

---

## File Modifications for Production

### server/.env (Production)
\`\`\`
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_management
PORT=5000
NODE_ENV=production
\`\`\`

### Frontend API URL
In production, update API calls from \`/api\` to your deployed backend URL.

---

## Submission Checklist

- [ ] Both servers run locally without errors
- [ ] Products display in inventory
- [ ] Can place orders successfully
- [ ] Stock decreases after order
- [ ] Order status can be updated
- [ ] GitHub repo contains both /client and /server
- [ ] README has setup instructions
- [ ] Backend deployed and accessible
- [ ] Frontend deployed on Vercel/Netlify
- [ ] All 3 pages working (Inventory, Place Order, Orders)

---

## Performance Optimization Tips

1. **Lazy load product images** (if added)
2. **Implement pagination** for large product lists
3. **Add request debouncing** for status updates
4. **Use MongoDB indexes** on frequently queried fields
5. **Cache products** data on frontend with Redux persist

---

## Support & Contact

For issues: ganesh.s@mygupio.com
Assignment: GUPIO MERN Stack - Inventory & Order Management

Good luck! 🚀
\`\`\`
