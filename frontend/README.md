# Luxe Interiors - Frontend

Modern e-commerce frontend for Luxe Interiors built with Next.js 14 and TypeScript.

## 🎯 Features

- **Modern UI/UX** - Premium design with smooth animations
- **Product Catalog** - Browse products by category
- **Shopping Cart** - Add/remove items with real-time updates
- **User Accounts** - Profile, orders, wishlist management
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Meta tags and semantic HTML
- **Performance** - Image optimization and lazy loading

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Beautiful icons
- **Axios** - API communication

## 📁 Project Structure

```
frontend/
├── lib/
│   ├── api.ts          # API client utilities
│   └── data.ts         # Mock data
├── components/
│   ├── layout/         # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   └── ProductGrid.tsx
│   └── ui/             # UI components
│       ├── button.tsx
│       ├── ProductCard.tsx
│       ├── CartDrawer.tsx
│       └── SearchModal.tsx
└── context/
    └── CartContext.tsx # Shopping cart state
```

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Create .env.local file
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 📄 Pages

### Public Pages
- `/` - Home page with hero and featured products
- `/Bedroom` - Bedroom category page
- `/Livingroom` - Living room category page
- `/Dining` - Dining category page
- `/Decor` - Decor category page

### User Pages
- `/Account` - User account dashboard
  - Profile information
  - Order history
  - Saved items
  - Settings

## 🎨 Design System

### Colors
- Primary: Stone (50-900)
- Accent: Custom gradients
- Status colors for orders

### Typography
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

### Components
All components follow a consistent design pattern with:
- Rounded corners (lg, xl, 2xl)
- Subtle shadows
- Smooth transitions
- Hover effects

## 🔌 API Integration

The frontend communicates with the backend API using axios:

```typescript
import { productsAPI, ordersAPI, authAPI } from '@/frontend/lib/api';

// Get products
const products = await productsAPI.getAll({ category: 'Bedroom' });

// Create order
const order = await ordersAPI.create(orderData);

// Login
const { token, user } = await authAPI.login({ email, password });
```

## 🛒 Shopping Cart

Cart functionality is managed through React Context:

```typescript
import { useCart } from '@/context/CartContext';

const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
```

## 📱 Responsive Breakpoints

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🎭 Animations

Framer Motion is used for:
- Page transitions
- Component entrance animations
- Hover effects
- Cart drawer animations

## 🔍 SEO

Each page includes:
- Proper meta tags
- Open Graph tags
- Semantic HTML
- Alt text for images
- Structured data (coming soon)

## 🚀 Performance

- Next.js Image optimization
- Code splitting
- Lazy loading
- Font optimization
- CSS optimization

## 🧪 Testing

```bash
npm test
```

## 📦 Build

```bash
npm run build
npm start
```

## 📝 License

MIT

## 👨‍💻 Author

Samuel Kavulavu
