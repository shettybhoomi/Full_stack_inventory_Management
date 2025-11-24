# Testing Checklist for MERN Assignment

## Pre-Submission Verification

### Backend Setup ✅
- [ ] MongoDB is running and accessible
- [ ] \`npm install\` completes without errors
- [ ] \`.env\` file created with MONGODB_URI
- [ ] \`npm run dev\` starts server on port 5000
- [ ] Health check passes: \`curl http://localhost:5000/health\`

### Frontend Setup ✅
- [ ] \`npm install\` completes without errors
- [ ] \`npm run dev\` starts dev server on port 3000
- [ ] No build errors in console
- [ ] All imports resolve correctly

### API Functionality ✅

#### Products API
- [ ] GET /api/products returns product list
- [ ] GET /api/products/:id returns single product
- [ ] POST /api/products creates new product
- [ ] PUT /api/products/:id updates product

#### Orders API
- [ ] GET /api/orders returns all orders
- [ ] GET /api/orders/:id returns single order
- [ ] POST /api/orders creates order with valid stock
- [ ] POST /api/orders fails with insufficient stock error
- [ ] PUT /api/orders/:id updates order status
- [ ] Stock decreases after order placement

### Frontend Components ✅

#### Inventory Page
- [ ] Displays all products
- [ ] Shows stock quantities
- [ ] Low stock indicator appears for items < 10
- [ ] Refresh button works
- [ ] No console errors

#### Place Order Page
- [ ] All products displayed with correct prices
- [ ] "Add to Cart" button works
- [ ] Products appear in cart after adding
- [ ] Can adjust quantities in cart
- [ ] Remove button removes items
- [ ] Total amount calculates correctly
- [ ] Quantity input validation works (max = stock)
- [ ] Success message appears after order
- [ ] Cart clears after successful order

#### Orders List Page
- [ ] Shows all placed orders
- [ ] Order IDs displayed
- [ ] Total amounts correct
- [ ] Status dropdown works
- [ ] Status updates reflected immediately
- [ ] "Show Items" expands order details
- [ ] Order items display correctly

### State Management ✅
- [ ] Redux store properly initialized
- [ ] Redux DevTools show correct state
- [ ] Async thunks dispatch properly
- [ ] Cart state persists during session
- [ ] Order state updates after creation

### Integration Tests ✅

#### End-to-End Flow
1. [ ] Start from Inventory page
   - Verify products load with stock
   - Note initial stock quantities

2. [ ] Navigate to Place Order
   - Add multiple products to cart
   - Verify cart updates

3. [ ] Place Order
   - Click "Place Order"
   - Verify success message
   - Verify order created in database

4. [ ] Return to Inventory
   - Verify stock decreased for ordered items
   - Confirm transactional update worked

5. [ ] Check Orders Page
   - New order appears in list
   - Correct totals shown
   - Can update status

### Error Handling ✅
- [ ] Network error shows message
- [ ] Invalid quantity prevents order
- [ ] Insufficient stock shows error
- [ ] Product not found handled
- [ ] Empty cart can't place order

### Browser Console ✅
- [ ] No JavaScript errors
- [ ] No CORS errors
- [ ] No 404 errors for resources
- [ ] No console warnings

### Performance ✅
- [ ] Page loads within 2 seconds
- [ ] Order placement completes < 1 second
- [ ] No memory leaks in DevTools
- [ ] Smooth interactions without lag

### Code Quality ✅
- [ ] No console.log debugging left
- [ ] Proper error handling throughout
- [ ] Consistent naming conventions
- [ ] Comments for complex logic
- [ ] Proper input validation

### Deployment Readiness ✅
- [ ] README.md complete with setup instructions
- [ ] API documentation in README
- [ ] .env.example shows required variables
- [ ] GitHub repo has both /client and /server
- [ ] No API keys in version control
- [ ] Build commands tested locally

### Documentation ✅
- [ ] README includes project overview
- [ ] Setup instructions are clear
- [ ] API endpoints documented
- [ ] Features listed
- [ ] Tech stack mentioned
- [ ] Deployment steps included

---

## Test Cases by Feature

### Test Case: Stock Reduction on Order
**Precondition:** Product with 10 units in stock
**Steps:**
1. View inventory - see 10 units
2. Add 3 units to cart
3. Place order
4. Return to inventory
5. Verify stock shows 7 units

**Expected:** Stock reduced by exactly ordered quantity

### Test Case: Low Stock Indicator
**Precondition:** Product with 5 units in stock
**Steps:**
1. Navigate to inventory
2. Find product with 5 units

**Expected:** Low stock badge displayed in red

### Test Case: Order Status Workflow
**Precondition:** Placed order with pending status
**Steps:**
1. Go to Orders page
2. Select "confirmed" from status dropdown
3. Observe status change
4. Refresh page
5. Verify status is still "confirmed"

**Expected:** Status updates persist in database

### Test Case: Cart Validation
**Precondition:** Product with 5 units available
**Steps:**
1. Add product to cart
2. Try to increase quantity to 6 in cart
3. Observe input behavior

**Expected:** Cannot exceed available stock quantity

### Test Case: Multi-Item Order
**Precondition:** Multiple products available
**Steps:**
1. Add 3 different products to cart
2. Set different quantities for each
3. Place order
4. Verify order contains all 3 items
5. Verify stock reduced for all products

**Expected:** All items included, all stock updated

---

## Database Verification

### Check Products Collection
\`\`\`bash
mongosh
db.products.find()
# Verify products have _id, name, price, stock, category, createdAt
\`\`\`

### Check Orders Collection
\`\`\`bash
db.orders.find().pretty()
# Verify orders have items, totalAmount, status, createdAt
\`\`\`

### Verify Stock Updates
\`\`\`bash
# Before order
db.products.findOne({ name: "Laptop" })

# Place order via frontend

# After order
db.products.findOne({ name: "Laptop" })
# Stock should be reduced by order quantity
\`\`\`

---

## Final Sign-Off Checklist

Before submitting:
- [ ] All tests above pass
- [ ] No errors in console
- [ ] Both servers deployable
- [ ] GitHub repo is public
- [ ] README is complete
- [ ] Sample data seeded in MongoDB
- [ ] Tested on clean machine (if possible)
- [ ] Email ready to send

---

## Submission Email Template

Subject: Submission – GUPIO Full Stack (MERN) Assignment: Inventory & Order Management

Body:
\`\`\`
Hi Team GUPIO,

Please find my submission for the Inventory & Order Management assignment.

GitHub Repo: [repository URL]
Deployed Frontend: [Vercel/Netlify URL]
Deployed Backend: [Render/Heroku URL]

Setup Instructions:
1. Clone repo
2. cd server && npm install && npm run dev
3. cd client && npm install && npm run dev
4. Access http://localhost:3000

Features Implemented:
✅ Product Inventory Management
✅ Place Orders with Stock Validation
✅ Order Status Tracking
✅ Transactional Stock Reduction
✅ Redux Toolkit State Management
✅ Tailwind CSS Styling
✅ Full REST API with validation
✅ Error Handling

Technologies Used:
Frontend: React 18, Redux Toolkit, Tailwind CSS, React Router, Axios
Backend: Node.js, Express.js, MongoDB, Mongoose

Thank you,
[Your Name]
\`\`\`
