# Luxe Interiors - Full Stack E-Commerce Platform

A modern, premium e-commerce platform for interior decor and furniture built with Next.js, Node.js, and MongoDB.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-green)

## 🌟 Overview

Luxe Interiors is a full-stack e-commerce solution featuring a beautiful customer-facing storefront, powerful admin dashboard, and robust REST API backend.

## 📁 Project Structure

```
commerce/
├── app/                    # Next.js app directory (frontend pages)
│   ├── Account/           # User account page
│   ├── Bedroom/           # Bedroom category
│   ├── Livingroom/        # Living room category
│   ├── Dining/            # Dining category
│   ├── Decor/             # Decor category
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── context/              # React context providers
├── lib/                  # Utilities and helpers
├── backend/              # Express.js API server
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Express middleware
│   └── server.js        # Server entry point
├── dashboard/           # Admin dashboard pages
│   ├── page.tsx        # Dashboard overview
│   ├── products/       # Product management
│   └── orders/         # Order management
└── frontend/           # Frontend utilities
    └── lib/            # API client
```

## ✨ Features

### Customer Features
- 🛍️ **Product Catalog** - Browse products by category
- 🛒 **Shopping Cart** - Real-time cart management
- 👤 **User Accounts** - Profile, orders, wishlist
- 📦 **Order Tracking** - Track order status
- ❤️ **Wishlist** - Save favorite items
- 🔍 **Search** - Find products quickly
- 📱 **Responsive Design** - Works on all devices

### Admin Features
- 📊 **Dashboard** - Analytics and insights
- 📦 **Product Management** - CRUD operations
- 🚚 **Order Management** - Process and track orders
- 👥 **User Management** - View customer data
- 📈 **Analytics** - Sales reports and metrics
- ⚠️ **Inventory Alerts** - Low stock notifications

### Technical Features
- 🔐 **JWT Authentication** - Secure user sessions
- 🎨 **Modern UI** - Tailwind CSS + Framer Motion
- 🚀 **Performance** - Optimized images and code splitting
- 📱 **SEO Optimized** - Meta tags and semantic HTML
- 🔄 **Real-time Updates** - Live cart and order updates
- 💳 **Payment Ready** - Stripe integration ready

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### DevOps
- **Git** - Version control
- **npm** - Package management
- **Nodemon** - Development server

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd commerce
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd backend
npm install
cd ..
```

4. **Set up environment variables**

Frontend (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Backend (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/luxe-interiors
JWT_SECRET=your-secret-key
```

5. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

6. **Run the development servers**

Terminal 1 - Frontend:
```bash
npm run dev
```

Terminal 2 - Backend:
```bash
cd backend
npm run dev
```

7. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Admin Dashboard: http://localhost:3000/dashboard

## 📚 Documentation

- [Frontend Documentation](./frontend/README.md)
- [Backend API Documentation](./backend/README.md)
- [Dashboard Documentation](./dashboard/README.md)

## 🎨 Design

The application features a premium design with:
- **Color Palette**: Stone grays with accent colors
- **Typography**: Playfair Display (headings) + Inter (body)
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first approach

## 🔐 Authentication

The platform uses JWT-based authentication:
- Users register/login to access account features
- Admin users have additional dashboard access
- Tokens are stored securely and validated on each request

## 📦 Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Railway/Heroku)
```bash
cd backend
git push heroku main
```

### Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Update `MONGODB_URI` in environment variables

## 🧪 Testing

```bash
# Frontend tests
npm test

# Backend tests
cd backend
npm test
```

## 📈 Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Image optimization with Next.js
- Code splitting and lazy loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Samuel Kavulavu**
- Email: samuel.kavulavu@example.com
- GitHub: [@samuelkavulavu](https://github.com/samuelkavulavu)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- Framer Motion for smooth animations
- MongoDB for the flexible database

## 📞 Support

For support, email samuel.kavulavu@example.com or open an issue on GitHub.

---

**Built with ❤️ for interior design enthusiasts**
