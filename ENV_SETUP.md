# Environment Configuration

## Frontend (.env.local)

Create a `.env.local` file in the root directory with the following variables:

```bash
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Backend (.env)

The backend already has an `env.example` file. Copy it to `.env` and configure:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/luxe-interiors
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/luxe-interiors

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe (Optional - for payments)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## Quick Setup

1. **Frontend**: Create `.env.local` in the project root
2. **Backend**: Copy `backend/env.example` to `backend/.env` and update values
3. **MongoDB**: Either install locally or use MongoDB Atlas (cloud)
4. **Start Backend**: `cd backend && npm run dev`
5. **Start Frontend**: `npm run dev`
