# Quick Start Guide

Get the Cake Bakery application running in minutes!

## Prerequisites Check

- [ ] Node.js (v14+) installed
- [ ] MongoDB installed and running (or MongoDB Atlas account)
- [ ] Cloudinary account created

## Step 1: Clone and Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# - MONGODB_URI (local: mongodb://localhost:27017/cake-bakery)
# - JWT_SECRET (any random string)
# - CLOUDINARY credentials from your Cloudinary dashboard
```

## Step 2: Create Admin User

```bash
# Run the admin creation script
node scripts/createAdmin.js

# Or with custom credentials:
node scripts/createAdmin.js admin@bakery.com admin123 "Admin Name"
```

## Step 3: Start Backend Server

```bash
# In backend directory
npm run dev

# Server should start on http://localhost:5000
```

## Step 4: Setup Frontend

```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Frontend should start on http://localhost:3000
```

## Step 5: Access the Application

1. **Customer View**: Open http://localhost:3000
   - Browse products
   - Add to cart
   - Place orders

2. **Admin Dashboard**: Open http://localhost:3000/admin/login
   - Login with admin credentials
   - Manage products
   - View and update orders

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` (or MongoDB service is started)
- Check MONGODB_URI in .env file

### Cloudinary Upload Fails
- Verify Cloudinary credentials in .env
- Check Cloudinary dashboard for API keys

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Update vite.config.js server port

### CORS Issues
- Ensure backend CORS is configured
- Check that frontend proxy in vite.config.js points to correct backend URL

## Testing the Application

### Create a Product (Admin)
1. Login as admin
2. Go to Products page
3. Click "Add New Product"
4. Fill form and upload images
5. Submit

### Place an Order (Customer)
1. Browse products
2. Click on a product
3. Add to cart
4. Go to cart
5. Proceed to checkout
6. Fill delivery information
7. Place order

### Update Order Status (Admin)
1. Go to Orders page
2. Select order
3. Change status dropdown
4. Status updates automatically

## Next Steps

- Review API documentation in `API_DOCUMENTATION.md`
- Check project structure in `PROJECT_STRUCTURE.md`
- See code examples in `CODE_EXAMPLES.md`
- Customize styling and add features

## Environment Variables Reference

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cake-bakery
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

### Cloudinary Setup
1. Go to https://cloudinary.com
2. Sign up for free account
3. Go to Dashboard
4. Copy:
   - Cloud Name
   - API Key
   - API Secret

## Production Deployment

### Backend
- Set environment variables on hosting platform
- Use MongoDB Atlas for database
- Update CORS settings for production domain

### Frontend
```bash
npm run build
# Deploy dist/ folder to hosting service
```

Happy coding! 🍰

