# Luxe Interiors - Admin Dashboard

Modern admin dashboard for managing the Luxe Interiors e-commerce platform.

## 🎯 Features

- **Dashboard Overview** - Key metrics and statistics
- **Product Management** - CRUD operations for products
- **Order Management** - Track and update orders
- **User Management** - View and manage customers
- **Analytics** - Sales reports and insights
- **Inventory Tracking** - Stock alerts and management
- **Real-time Updates** - Live order notifications

## 🎨 Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide Icons** - Icon library
- **Axios** - API requests

## 📊 Dashboard Pages

### Main Dashboard (`/dashboard`)
- Revenue statistics
- Order counts by status
- Top selling products
- Recent orders
- Low stock alerts
- User growth metrics

### Products Management (`/dashboard/products`)
- Product list with search and filters
- Add/Edit/Delete products
- Stock management
- Category organization
- Image uploads
- Bulk operations

### Orders Management (`/dashboard/orders`)
- Order list with status filters
- Order details view
- Status updates
- Tracking information
- Customer details
- Payment status

## 🚀 Getting Started

The dashboard is integrated into the main Next.js application. Access it at:

```
http://localhost:3000/dashboard
```

## 🔐 Access Control

The dashboard requires admin authentication. Only users with `role: 'admin'` can access dashboard routes.

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px+)
- Tablet (768px+)
- Mobile (320px+)

## 🎨 UI Components

All dashboard pages use shared UI components from `/components/ui`:
- Button
- ProductCard
- Forms
- Modals
- Tables

## 📈 Analytics

Dashboard analytics are powered by the backend API:
- Real-time data
- Date range filtering
- Export capabilities
- Visual charts (coming soon)

## 🔄 State Management

- React hooks for local state
- Context API for global state
- API integration with axios

## 🎯 Future Enhancements

- [ ] Advanced analytics charts
- [ ] Bulk product import/export
- [ ] Email template management
- [ ] Discount code management
- [ ] Customer support chat
- [ ] Notification system
- [ ] Activity logs

## 👨‍💻 Development

To add new dashboard pages:

1. Create page in `/dashboard/[page-name]/page.tsx`
2. Add navigation link
3. Implement API integration
4. Add proper authentication checks

## 📝 License

MIT
