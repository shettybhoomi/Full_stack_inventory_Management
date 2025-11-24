"use client"
import { Copy, Github } from "lucide-react"
import { useState } from "react"

export default function Page() {
  const [copied, setCopied] = useState("")

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(""), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">GUPIO MERN Stack</h1>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition"
          >
            <Github size={20} />
            GitHub
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Hero Section */}
        <section className="space-y-4">
          <h2 className="text-5xl font-bold text-white">Inventory & Order Management System</h2>
          <p className="text-xl text-slate-300">
            A production-ready MERN stack application with transactional inventory management, Redux state management,
            and real-time stock updates.
          </p>
          <div className="flex gap-4 flex-wrap pt-4">
            <a
              href="#setup"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Quick Start
            </a>
            <a
              href="#features"
              className="border border-blue-400 text-blue-400 hover:bg-blue-400/10 px-6 py-2 rounded-lg font-medium transition"
            >
              Features
            </a>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Features</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                title: "📦 Product Inventory",
                desc: "Manage products with real-time stock levels and low-stock indicators",
              },
              {
                title: "🛒 Shopping Cart",
                desc: "Add products to cart with quantity validation against available stock",
              },
              {
                title: "📋 Order Management",
                desc: "Place orders, track status (pending → confirmed → shipped → delivered)",
              },
              {
                title: "⚡ Transactional Updates",
                desc: "Stock automatically reduces on order placement with atomic transactions",
              },
              {
                title: "🎯 Redux Toolkit",
                desc: "Professional state management with async thunks for API integration",
              },
              { title: "🎨 Responsive UI", desc: "Beautiful Tailwind CSS design that works on all devices" },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition"
              >
                <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Tech Stack</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h4 className="text-xl font-bold text-blue-400 mb-4">Frontend</h4>
              <ul className="space-y-2 text-slate-300">
                <li>✓ React 18 (Hooks, Functional Components)</li>
                <li>✓ Redux Toolkit for state management</li>
                <li>✓ React Router for navigation</li>
                <li>✓ Tailwind CSS for styling</li>
                <li>✓ Axios for API calls</li>
                <li>✓ Vite for fast development</li>
              </ul>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h4 className="text-xl font-bold text-blue-400 mb-4">Backend</h4>
              <ul className="space-y-2 text-slate-300">
                <li>✓ Node.js runtime</li>
                <li>✓ Express.js framework</li>
                <li>✓ MongoDB database</li>
                <li>✓ Mongoose ODM</li>
                <li>✓ CORS enabled</li>
                <li>✓ Input validation</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Setup Section */}
        <section id="setup" className="space-y-6 bg-slate-800/50 border border-slate-700 rounded-lg p-8">
          <h3 className="text-3xl font-bold text-white">Quick Setup</h3>

          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-bold text-blue-400 mb-2">1. Backend Setup</h4>
              <div className="bg-slate-900 rounded p-4 space-y-2">
                <CodeBlock code="cd server && npm install" id="backend-1" onCopy={copyToClipboard} copied={copied} />
                <CodeBlock
                  code='echo "MONGODB_URI=mongodb://localhost:27017/inventory_management" > .env'
                  id="backend-2"
                  onCopy={copyToClipboard}
                  copied={copied}
                />
                <CodeBlock code="npm run dev" id="backend-3" onCopy={copyToClipboard} copied={copied} />
              </div>
              <p className="text-sm text-slate-400 mt-2">Backend runs on http://localhost:5000</p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-blue-400 mb-2">2. Frontend Setup</h4>
              <div className="bg-slate-900 rounded p-4 space-y-2">
                <CodeBlock code="cd client && npm install" id="frontend-1" onCopy={copyToClipboard} copied={copied} />
                <CodeBlock code="npm run dev" id="frontend-2" onCopy={copyToClipboard} copied={copied} />
              </div>
              <p className="text-sm text-slate-400 mt-2">Frontend runs on http://localhost:3000</p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-blue-400 mb-2">3. Seed Sample Data</h4>
              <CodeBlock
                code="cd server && node scripts/seedData.js"
                id="seed"
                onCopy={copyToClipboard}
                copied={copied}
              />
            </div>
          </div>
        </section>

        {/* API Documentation */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">API Endpoints</h3>
          <div className="grid gap-4">
            {[
              { method: "GET", endpoint: "/api/products", desc: "Fetch all products" },
              { method: "POST", endpoint: "/api/products", desc: "Create new product" },
              { method: "GET", endpoint: "/api/products/:id", desc: "Get single product" },
              { method: "GET", endpoint: "/api/orders", desc: "Fetch all orders" },
              { method: "POST", endpoint: "/api/orders", desc: "Place new order (reduces stock)" },
              { method: "GET", endpoint: "/api/orders/:id", desc: "Get single order" },
              { method: "PUT", endpoint: "/api/orders/:id", desc: "Update order status" },
            ].map((api, i) => (
              <div
                key={i}
                className="bg-slate-800 border border-slate-700 rounded p-4 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className={`px-2 py-1 rounded text-sm font-bold ${
                        api.method === "GET"
                          ? "bg-blue-900 text-blue-200"
                          : api.method === "POST"
                            ? "bg-green-900 text-green-200"
                            : "bg-amber-900 text-amber-200"
                      }`}
                    >
                      {api.method}
                    </span>
                    <code className="text-blue-300 font-mono">{api.endpoint}</code>
                  </div>
                  <p className="text-slate-400 text-sm">{api.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project Structure */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Project Structure</h3>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 font-mono text-sm text-slate-300 overflow-x-auto">
            <pre>{`inventory-management/
├── server/                    # Backend
│   ├── models/
│   │   ├── Product.js        # Product schema
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── productRoutes.js  # Product APIs
│   │   └── orderRoutes.js    # Order APIs
│   ├── scripts/
│   │   └── seedData.js       # Sample data
│   ├── server.js             # Express setup
│   ├── package.json
│   └── .env
│
├── client/                    # Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── InventoryPage.jsx    # Product list
│   │   │   ├── OrderFormPage.jsx    # Cart & order
│   │   │   └── OrderListPage.jsx    # Order history
│   │   ├── slices/
│   │   │   ├── productsSlice.js     # Redux products
│   │   │   ├── ordersSlice.js       # Redux orders
│   │   │   └── cartSlice.js         # Redux cart
│   │   ├── App.jsx           # Main app
│   │   ├── store.js          # Redux store
│   │   └── index.css         # Tailwind styles
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── README.md                 # Full documentation
├── SETUP_GUIDE.md           # Setup instructions
├── API_TESTING.md           # API examples
└── TESTING_CHECKLIST.md     # Test cases`}</pre>
          </div>
        </section>

        {/* Pages Overview */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Application Pages</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Inventory Page",
                url: "/",
                desc: "View all products with stock levels, prices, and low-stock indicators",
              },
              {
                title: "Place Order",
                url: "/place-order",
                desc: "Add products to cart, adjust quantities, and submit orders",
              },
              {
                title: "Order List",
                url: "/orders",
                desc: "View order history, details, and update order status",
              },
            ].map((page, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h4 className="text-lg font-bold text-blue-400 mb-2">{page.title}</h4>
                <code className="text-slate-400 text-sm mb-3 block">{page.url}</code>
                <p className="text-slate-400 text-sm">{page.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Key Implementation Details</h3>
          <div className="space-y-4">
            {[
              {
                title: "Transactional Inventory Updates",
                desc: "When an order is placed, inventory is reduced atomically. If stock is insufficient, the order is rejected.",
              },
              {
                title: "Redux Toolkit State Management",
                desc: "Separate slices for products, orders, and cart. Async thunks handle all API communication.",
              },
              {
                title: "Input Validation",
                desc: "Both frontend and backend validate inputs. Quantities cannot exceed available stock.",
              },
              {
                title: "Error Handling",
                desc: "Comprehensive error handling with user-friendly messages for all failure scenarios.",
              },
              {
                title: "Real-time UI Updates",
                desc: "After order placement, inventory updates immediately and cart clears automatically.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                <h4 className="font-bold text-blue-400 mb-2">{item.title}</h4>
                <p className="text-slate-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testing Section */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Testing Guide</h3>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-4">
            <div>
              <h4 className="font-bold text-blue-400 mb-2">1. Test Inventory View</h4>
              <p className="text-slate-300 text-sm">
                Navigate to / and verify all products display with current stock quantities.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-2">2. Test Order Placement</h4>
              <p className="text-slate-300 text-sm">
                Go to /place-order, add items to cart, and place order. Verify success message appears.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-2">3. Verify Stock Reduction</h4>
              <p className="text-slate-300 text-sm">
                Return to Inventory page. Confirm stock decreased for ordered items.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-2">4. Test Order History</h4>
              <p className="text-slate-300 text-sm">
                Go to /orders and see placed orders. Update order status and refresh to verify persistence.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-blue-400 mb-2">5. Test Error Handling</h4>
              <p className="text-slate-300 text-sm">
                Try to order more than available stock. Error message should appear.
              </p>
            </div>
          </div>
        </section>

        {/* Deployment Info */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Deployment</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-bold text-blue-400 mb-4">Frontend (Vercel)</h4>
              <ol className="space-y-2 text-slate-300 text-sm list-decimal list-inside">
                <li>
                  Build: <code className="bg-slate-900 px-2 py-1">npm run build</code>
                </li>
                <li>Deploy dist folder to Vercel</li>
                <li>Set backend API URL in environment</li>
              </ol>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-bold text-blue-400 mb-4">Backend (Render)</h4>
              <ol className="space-y-2 text-slate-300 text-sm list-decimal list-inside">
                <li>Push to GitHub</li>
                <li>Connect repo to Render</li>
                <li>Set MONGODB_URI env var</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Files to Review */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-white">Important Files</h3>
          <div className="space-y-2">
            {[
              "README.md - Complete documentation",
              "SETUP_GUIDE.md - Detailed setup instructions",
              "API_TESTING.md - API examples and testing",
              "TESTING_CHECKLIST.md - Comprehensive test cases",
              "server/server.js - Express app setup",
              "client/src/App.jsx - React routing",
              "client/src/store.js - Redux store configuration",
            ].map((file, i) => (
              <div
                key={i}
                className="bg-slate-800 border border-slate-700 rounded p-3 text-slate-300 text-sm font-mono"
              >
                {file}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Ready to Deploy?</h3>
          <p className="text-blue-100">
            Follow the setup guide above to run locally, then deploy to your hosting platform.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#setup"
              className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition"
            >
              Start Setup
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-16 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>GUPIO MERN Stack Assignment | Inventory & Order Management System</p>
          <p className="mt-2">Built with React, Node.js, Express, MongoDB, Redux Toolkit & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}

function CodeBlock({
  code,
  id,
  onCopy,
  copied,
}: { code: string; id: string; onCopy: (text: string, id: string) => void; copied: string }) {
  return (
    <div className="flex items-center justify-between bg-slate-950 rounded px-3 py-2 group hover:bg-slate-800 transition">
      <code className="text-green-400 text-sm font-mono flex-1 overflow-x-auto">{code}</code>
      <button
        onClick={() => onCopy(code, id)}
        className="ml-2 p-1 rounded hover:bg-slate-700 transition opacity-0 group-hover:opacity-100"
        title="Copy to clipboard"
      >
        <Copy size={16} className={copied === id ? "text-green-400" : "text-slate-400"} />
      </button>
    </div>
  )
}
