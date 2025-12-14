# Project Structure

## Complete File Tree

```
cake-bakery/
│
├── backend/
│   ├── models/
│   │   ├── User.js              # User schema (admin/customer)
│   │   ├── Product.js           # Product schema
│   │   └── Order.js             # Order schema
│   │
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── products.js          # Product CRUD routes
│   │   ├── orders.js            # Order management routes
│   │   └── upload.js            # Image upload routes
│   │
│   ├── middleware/
│   │   └── auth.js              # JWT authentication & admin middleware
│   │
│   ├── utils/
│   │   └── cloudinary.js        # Cloudinary upload/delete utilities
│   │
│   ├── scripts/
│   │   └── createAdmin.js       # Script to create admin user
│   │
│   ├── server.js                # Express server entry point
│   ├── package.json             # Backend dependencies
│   ├── .env.example             # Environment variables template
│   ├── .gitignore               # Git ignore file
│   └── README.md                # Backend documentation
│
├── frontend/
│   ├── public/                  # Static assets
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   ├── AddProductModal.jsx    # Add product form
│   │   │   │   ├── EditProductModal.jsx   # Edit product form
│   │   │   │   └── Modal.css              # Modal styles
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx             # Navigation component
│   │   │   │   └── Navbar.css             # Navbar styles
│   │   │   │
│   │   │   └── routes/
│   │   │       ├── PrivateRoute.jsx       # Protected route wrapper
│   │   │       └── AdminRoute.jsx         # Admin-only route wrapper
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx                   # Home page
│   │   │   ├── Home.css
│   │   │   ├── Products.jsx               # Product listing page
│   │   │   ├── Products.css
│   │   │   ├── ProductDetail.jsx          # Product detail page
│   │   │   ├── ProductDetail.css
│   │   │   ├── Cart.jsx                   # Shopping cart page
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.jsx               # Checkout page
│   │   │   ├── Checkout.css
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx         # Admin login page
│   │   │       ├── AdminLogin.css
│   │   │       ├── AdminDashboard.jsx     # Admin dashboard
│   │   │       ├── AdminDashboard.css
│   │   │       ├── AdminProducts.jsx      # Product management
│   │   │       ├── AdminProducts.css
│   │   │       ├── AdminOrders.jsx        # Order management
│   │   │       └── AdminOrders.css
│   │   │
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js           # Auth state management
│   │   │   │   ├── cartSlice.js           # Cart state management
│   │   │   │   └── productSlice.js        # Product state management
│   │   │   └── store.js                   # Redux store configuration
│   │   │
│   │   ├── utils/
│   │   │   └── axios.js                   # Axios instance with interceptors
│   │   │
│   │   ├── App.jsx                        # Main app component
│   │   ├── main.jsx                       # React entry point
│   │   └── index.css                      # Global styles
│   │
│   ├── index.html                         # HTML template
│   ├── vite.config.js                     # Vite configuration
│   ├── package.json                       # Frontend dependencies
│   └── .gitignore                         # Git ignore file
│
├── README.md                              # Main project README
├── API_DOCUMENTATION.md                   # Complete API documentation
└── PROJECT_STRUCTURE.md                   # This file
```

## Component Hierarchy

### Customer-Facing Pages
```
App
├── Navbar
├── Home
│   └── Featured Products
├── Products
│   ├── Category Filters
│   └── Product Grid
├── ProductDetail
│   ├── Image Gallery
│   ├── Product Info
│   └── Add to Cart
├── Cart
│   ├── Cart Items
│   └── Order Summary
└── Checkout
    ├── Customer Form
    ├── Address Form
    └── Order Summary
```

### Admin Pages
```
App
├── Navbar
├── AdminLogin
├── AdminDashboard
│   └── Statistics Cards
├── AdminProducts
│   ├── Product Grid
│   ├── AddProductModal
│   └── EditProductModal
└── AdminOrders
    ├── Status Filters
    ├── Order Cards
    └── Status Update
```

## State Management

### Redux Store Structure
```javascript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
  },
  cart: {
    items: CartItem[]
  },
  products: {
    products: Product[],
    currentProduct: Product | null,
    totalPages: number,
    currentPage: number,
    loading: boolean,
    error: string | null
  }
}
```

## Data Flow

### Customer Flow
1. Browse Products → View Details → Add to Cart
2. Cart → Update Quantities → Checkout
3. Checkout → Submit Order → Order Created

### Admin Flow
1. Login → Dashboard → View Stats
2. Products → Create/Edit/Delete Products
3. Orders → View Orders → Update Status

### Authentication Flow
1. Login/Register → JWT Token → Store in localStorage
2. Protected Routes → Check Token → Verify with Backend
3. API Requests → Add Token to Headers → Backend Validates

## API Integration

### Frontend API Calls
- Authentication: `authSlice.js` handles login/register
- Products: `productSlice.js` fetches products
- Orders: Direct axios calls in components
- Cart: Local Redux state (can be persisted to backend)

### Backend API Structure
- `/api/auth/*` - Authentication endpoints
- `/api/products/*` - Product CRUD
- `/api/orders/*` - Order management
- `/api/upload/*` - Image uploads

## Key Features by File

### Backend
- `server.js` - Express server setup, MongoDB connection
- `models/*` - MongoDB schemas with validation
- `middleware/auth.js` - JWT verification, role-based access
- `routes/*` - RESTful API endpoints
- `utils/cloudinary.js` - Image upload/delete operations

### Frontend
- `App.jsx` - Route configuration, global layout
- `store/slices/*` - Redux state management
- `components/admin/*` - Admin UI components
- `pages/*` - Page components for different views
- `utils/axios.js` - Configured axios with auth interceptors

## Security Implementation

### Backend
- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control (RBAC)
- Input validation with express-validator
- CORS configuration

### Frontend
- Protected routes with route guards
- Token storage in localStorage
- Automatic token injection in API calls
- Redirect on authentication errors

## Image Upload Flow

1. Admin selects images in form
2. Images sent to `/api/upload` endpoint
3. Multer processes files
4. Cloudinary uploads images
5. Image URLs stored in database
6. Frontend displays images from URLs

