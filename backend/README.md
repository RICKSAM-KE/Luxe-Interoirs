# Luxe Interiors - Backend API

Backend API for the Luxe Interiors e-commerce platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- **RESTful API** with Express.js
- **MongoDB** database with Mongoose ODM
- **JWT Authentication** for secure user sessions
- **Role-based Authorization** (User/Admin)
- **Product Management** with filtering and search
- **Order Processing** with status tracking
- **User Management** with profiles and wishlists
- **Analytics Dashboard** with sales metrics
- **Payment Integration** ready (Stripe/M-Pesa)
- **Email Notifications** with Nodemailer

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `env.example`:
```bash
cp env.example .env
```

4. Configure your environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/luxe-interiors
JWT_SECRET=your-secret-key
# Add other variables as needed
```

## 🚦 Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/tracking` - Update tracking info (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Admin)
- `PUT /api/users/profile` - Update profile
- `POST /api/users/wishlist/:productId` - Add to wishlist
- `DELETE /api/users/wishlist/:productId` - Remove from wishlist

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard stats (Admin)
- `GET /api/analytics/sales` - Get sales analytics (Admin)

## 🗄️ Database Models

### User
- Authentication & profile
- Addresses
- Wishlist
- Cart
- Order history

### Product
- Product details
- Pricing & inventory
- Categories & tags
- Images
- Reviews & ratings

### Order
- Order items
- Shipping address
- Payment info
- Status tracking
- Order history

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-token>
```

## 🛡️ Authorization

Routes are protected with middleware:
- `protect` - Requires authentication
- `authorize('admin')` - Requires admin role

## 📊 Query Parameters

### Products
- `category` - Filter by category
- `minPrice` / `maxPrice` - Price range
- `search` - Text search
- `sort` - Sort field
- `page` / `limit` - Pagination

### Orders
- `status` - Filter by status
- `page` / `limit` - Pagination

## 🧪 Testing

```bash
npm test
```

## 📝 License

MIT

## 👨‍💻 Author

Samuel Kavulavu
