# Cake Bakery - Full-Stack MERN Application

A complete full-stack web application for a Cake Bakery Online Store built with MongoDB, Express.js, React.js, and Node.js.

## Features

### Customer Features
- Browse products with category filtering
- View product details with image gallery
- Add products to cart
- Update cart quantities
- Checkout with delivery address
- Order placement

### Admin Features
- Secure admin login (JWT role-based authentication)
- Product management (Create, Read, Update, Delete)
- Multiple image upload per product (Cloudinary integration)
- View all customer orders
- Update order status (pending/confirmed/preparation/delivered)
- Unread order notifications

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Cloudinary for image storage
- Multer for file uploads
- Express Validator for input validation

### Frontend
- React.js 18
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- React Toastify for notifications
- Vite for build tooling

## Project Structure

```
cake-bakery/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── upload.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── cloudinary.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── layout/
│   │   │   └── routes/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── ...
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   └── store.js
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## MongoDB Schemas

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String,
  password: String (required, hashed),
  role: String (enum: ['admin', 'customer'], default: 'customer'),
  timestamps: true
}
```

### Product Schema
```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required, min: 0),
  category: String (required, enum),
  images: [{
    url: String,
    public_id: String
  }],
  inStock: Boolean (default: true),
  timestamps: true
}
```

### Order Schema
```javascript
{
  customer: {
    name: String (required),
    email: String (required),
    phone: String (required)
  },
  deliveryAddress: {
    street: String (required),
    city: String (required),
    state: String (required),
    zipCode: String (required)
  },
  items: [{
    product: ObjectId (ref: Product),
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  totalAmount: Number (required),
  status: String (enum: ['pending', 'confirmed', 'preparation', 'delivered']),
  notes: String,
  isRead: Boolean (default: false),
  timestamps: true
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new customer
- `POST /api/auth/login` - Login user (admin/customer)
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (with pagination & category filter)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get orders (all for admin, own for customer)
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `PUT /api/orders/:id/read` - Mark order as read (admin only)
- `GET /api/orders/stats/unread` - Get unread orders count (admin only)

### Uploads
- `POST /api/upload` - Upload images
- `POST /api/upload/product/:productId` - Add images to product
- `DELETE /api/upload/product/:productId/image/:imageIndex` - Remove image from product

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for image storage)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cake-bakery
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Creating Admin User

To create an admin user, you can use MongoDB Compass or mongo shell:

```javascript
use cake-bakery
db.users.insertOne({
  name: "Admin User",
  email: "admin@bakery.com",
  password: "$2a$10$..." // bcrypt hash of your password
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or create a script in backend to seed admin user.

## Usage

### For Customers
1. Browse products on the home page
2. Filter by category
3. View product details
4. Add items to cart
5. Proceed to checkout
6. Fill in delivery information
7. Place order

### For Admins
1. Login at `/admin/login`
2. Access dashboard to view statistics
3. Manage products at `/admin/products`
4. View and manage orders at `/admin/orders`
5. Update order statuses
6. Receive notifications for new orders

## Security Features
- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control (RBAC)
- Protected routes on frontend and backend
- Input validation on both client and server
- CORS configuration

## Deployment

### Backend Deployment
1. Set environment variables on hosting platform
2. Ensure MongoDB connection string is correct
3. Deploy to platforms like Heroku, Railway, or Render

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or GitHub Pages

## Future Enhancements
- User order history
- Email notifications for order updates
- Product reviews and ratings
- Payment gateway integration
- Search functionality
- Advanced filtering options
- Admin analytics dashboard

## License
This project is open source and available for educational purposes.

## Support
For issues or questions, please open an issue on the repository.

