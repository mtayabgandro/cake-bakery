# API Documentation

Complete API documentation for Cake Bakery Backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### 1. Authentication

#### Register Customer
**POST** `/auth/register`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

Response (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

#### Login
**POST** `/auth/login`

Request body:
```json
{
  "email": "admin@bakery.com",
  "password": "admin123"
}
```

Response (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@bakery.com",
    "role": "admin"
  }
}
```

#### Get Current User
**GET** `/auth/me`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@bakery.com",
    "role": "admin"
  }
}
```

---

### 2. Products

#### Get All Products
**GET** `/products`

Query parameters:
- `category` (optional): Filter by category
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 12)

Example: `/products?category=Birthday%20Cake&page=1&limit=10`

Response (200):
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Chocolate Cake",
      "description": "Delicious chocolate cake",
      "price": 29.99,
      "category": "Birthday Cake",
      "images": [
        {
          "url": "https://res.cloudinary.com/...",
          "public_id": "cake-bakery/products/xyz"
        }
      ],
      "inStock": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "total": 50
}
```

#### Get Single Product
**GET** `/products/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Chocolate Cake",
  "description": "Delicious chocolate cake",
  "price": 29.99,
  "category": "Birthday Cake",
  "images": [...],
  "inStock": true
}
```

#### Create Product (Admin Only)
**POST** `/products`

Headers:
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

Request body:
```json
{
  "name": "Vanilla Cake",
  "description": "Classic vanilla cake",
  "price": 24.99,
  "category": "Birthday Cake",
  "images": [
    {
      "url": "https://res.cloudinary.com/...",
      "public_id": "cake-bakery/products/abc"
    }
  ],
  "inStock": true
}
```

Response (201): Product object

#### Update Product (Admin Only)
**PUT** `/products/:id`

Headers:
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

Request body (all fields optional):
```json
{
  "name": "Updated Name",
  "price": 27.99,
  "inStock": false
}
```

Response (200): Updated product object

#### Delete Product (Admin Only)
**DELETE** `/products/:id`

Headers:
```
Authorization: Bearer <admin_token>
```

Response (200):
```json
{
  "message": "Product deleted successfully"
}
```

---

### 3. Orders

#### Create Order
**POST** `/orders`

Request body:
```json
{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  },
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "items": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 2
    }
  ],
  "notes": "Please deliver before 3 PM"
}
```

Response (201):
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "customer": {...},
  "deliveryAddress": {...},
  "items": [
    {
      "product": "507f1f77bcf86cd799439011",
      "name": "Chocolate Cake",
      "price": 29.99,
      "quantity": 2,
      "image": "https://..."
    }
  ],
  "totalAmount": 59.98,
  "status": "pending",
  "notes": "Please deliver before 3 PM",
  "isRead": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get Orders
**GET** `/orders`

Headers:
```
Authorization: Bearer <token>
```

Query parameters:
- `status` (optional): Filter by status
- `page` (optional): Page number (admin only)
- `limit` (optional): Items per page (admin only)

Response (200):
```json
{
  "orders": [...],
  "totalPages": 3,
  "currentPage": 1,
  "total": 25
}
```

#### Get Single Order
**GET** `/orders/:id`

Headers:
```
Authorization: Bearer <token>
```

Response (200): Order object with populated product references

#### Update Order Status (Admin Only)
**PUT** `/orders/:id/status`

Headers:
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

Request body:
```json
{
  "status": "confirmed"
}
```

Valid statuses: `pending`, `confirmed`, `preparation`, `delivered`

Response (200): Updated order object

#### Mark Order as Read (Admin Only)
**PUT** `/orders/:id/read`

Headers:
```
Authorization: Bearer <admin_token>
```

Response (200): Updated order object with `isRead: true`

#### Get Unread Orders Count (Admin Only)
**GET** `/orders/stats/unread`

Headers:
```
Authorization: Bearer <admin_token>
```

Response (200):
```json
{
  "unreadCount": 5
}
```

---

### 4. File Uploads

#### Upload Images
**POST** `/upload`

Headers:
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

Request body (FormData):
```
images: [File, File, ...]
```

Response (200):
```json
{
  "message": "Images uploaded successfully",
  "images": [
    {
      "url": "https://res.cloudinary.com/...",
      "public_id": "cake-bakery/products/xyz"
    }
  ]
}
```

#### Add Images to Product
**POST** `/upload/product/:productId`

Headers:
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

Request body (FormData):
```
images: [File, File, ...]
```

Response (200):
```json
{
  "message": "Images added successfully",
  "images": [...],
  "product": {...}
}
```

#### Remove Image from Product
**DELETE** `/upload/product/:productId/image/:imageIndex`

Headers:
```
Authorization: Bearer <admin_token>
```

Response (200):
```json
{
  "message": "Image removed successfully",
  "product": {...}
}
```

---

## Error Responses

All endpoints may return error responses:

### 400 Bad Request
```json
{
  "message": "Validation error",
  "errors": [
    {
      "msg": "Invalid email format",
      "param": "email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admin only."
}
```

### 404 Not Found
```json
{
  "message": "Product not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": "Error details"
}
```

## Example Usage

### Using cURL

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@bakery.com","password":"admin123"}'

# Get products
curl http://localhost:5000/api/products

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer":{"name":"John","email":"john@example.com","phone":"123"},
    "deliveryAddress":{"street":"123 Main","city":"NY","state":"NY","zipCode":"10001"},
    "items":[{"product":"507f1f77bcf86cd799439011","quantity":1}]
  }'
```

### Using JavaScript/Fetch

```javascript
// Login
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@bakery.com',
    password: 'admin123'
  })
});
const data = await response.json();
const token = data.token;

// Get products
const productsResponse = await fetch('http://localhost:5000/api/products');
const products = await productsResponse.json();

// Create product (admin)
const productResponse = await fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    name: 'New Cake',
    description: 'Delicious cake',
    price: 29.99,
    category: 'Birthday Cake'
  })
});
```

