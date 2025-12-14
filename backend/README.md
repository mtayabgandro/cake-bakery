# Cake Bakery Backend API

Backend REST API for Cake Bakery Online Store.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `CLOUDINARY_CLOUD_NAME`: Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Cloudinary API key
- `CLOUDINARY_API_SECRET`: Cloudinary API secret

3. Start server:
```bash
npm run dev  # Development mode with nodemon
npm start    # Production mode
```

## API Documentation

### Authentication Endpoints

#### Register Customer
```
POST /api/auth/register
Body: {
  name: string,
  email: string,
  password: string,
  phone?: string
}
Response: {
  token: string,
  user: { id, name, email, role }
}
```

#### Login
```
POST /api/auth/login
Body: {
  email: string,
  password: string
}
Response: {
  token: string,
  user: { id, name, email, role }
}
```

#### Get Current User
```
GET /api/auth/me
Headers: { Authorization: "Bearer <token>" }
Response: {
  user: { id, name, email, role }
}
```

### Product Endpoints

#### Get All Products
```
GET /api/products?category=<category>&page=<page>&limit=<limit>
Response: {
  products: Product[],
  totalPages: number,
  currentPage: number,
  total: number
}
```

#### Get Single Product
```
GET /api/products/:id
Response: Product
```

#### Create Product (Admin Only)
```
POST /api/products
Headers: { Authorization: "Bearer <token>" }
Body: {
  name: string,
  description: string,
  price: number,
  category: string,
  images?: Image[],
  inStock?: boolean
}
Response: Product
```

#### Update Product (Admin Only)
```
PUT /api/products/:id
Headers: { Authorization: "Bearer <token>" }
Body: { ...product fields to update }
Response: Product
```

#### Delete Product (Admin Only)
```
DELETE /api/products/:id
Headers: { Authorization: "Bearer <token>" }
Response: { message: string }
```

### Order Endpoints

#### Create Order
```
POST /api/orders
Body: {
  customer: {
    name: string,
    email: string,
    phone: string
  },
  deliveryAddress: {
    street: string,
    city: string,
    state: string,
    zipCode: string
  },
  items: [{ product: string, quantity: number }],
  notes?: string
}
Response: Order
```

#### Get Orders
```
GET /api/orders?status=<status>&page=<page>&limit=<limit>
Headers: { Authorization: "Bearer <token>" }
Response: {
  orders: Order[],
  totalPages?: number,
  currentPage?: number,
  total?: number
}
```

#### Get Single Order
```
GET /api/orders/:id
Headers: { Authorization: "Bearer <token>" }
Response: Order
```

#### Update Order Status (Admin Only)
```
PUT /api/orders/:id/status
Headers: { Authorization: "Bearer <token>" }
Body: { status: "pending" | "confirmed" | "preparation" | "delivered" }
Response: Order
```

#### Mark Order as Read (Admin Only)
```
PUT /api/orders/:id/read
Headers: { Authorization: "Bearer <token>" }
Response: Order
```

#### Get Unread Orders Count (Admin Only)
```
GET /api/orders/stats/unread
Headers: { Authorization: "Bearer <token>" }
Response: { unreadCount: number }
```

### Upload Endpoints

#### Upload Images
```
POST /api/upload
Headers: { 
  Authorization: "Bearer <token>",
  "Content-Type": "multipart/form-data"
}
Body: FormData with "images" field (multiple files)
Response: {
  message: string,
  images: [{ url: string, public_id: string }]
}
```

#### Add Images to Product
```
POST /api/upload/product/:productId
Headers: { 
  Authorization: "Bearer <token>",
  "Content-Type": "multipart/form-data"
}
Body: FormData with "images" field
Response: {
  message: string,
  images: Image[],
  product: Product
}
```

#### Remove Image from Product
```
DELETE /api/upload/product/:productId/image/:imageIndex
Headers: { Authorization: "Bearer <token>" }
Response: {
  message: string,
  product: Product
}
```

## Error Responses

All endpoints may return error responses in this format:
```json
{
  "message": "Error description",
  "errors": [] // For validation errors
}
```

Status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

