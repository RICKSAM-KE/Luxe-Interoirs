# 🚀 Supabase Setup Guide for Luxe Interiors

## Overview

We're using **Supabase** instead of MongoDB + custom backend for:
- ✅ **Authentication** - Built-in auth with email/password
- ✅ **Database** - PostgreSQL database
- ✅ **Row Level Security** - Secure data access
- ✅ **Real-time** - Optional real-time subscriptions
- ✅ **Free tier** - Generous free tier, no credit card required

---

## 📋 Step-by-Step Setup

### Step 1: Create a Supabase Account

1. Go to https://supabase.com
2. Click **"Start your project"**
3. Sign up with GitHub (recommended) or email
4. It's **100% free** to start!

### Step 2: Create a New Project

1. Click **"New Project"**
2. Fill in:
   - **Name**: `luxe-interiors` (or any name you like)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you (e.g., `us-east-1`)
3. Click **"Create new project"**
4. Wait 2-3 minutes for setup to complete ⏳

### Step 3: Get Your API Keys

1. In your Supabase project dashboard, click **"Settings"** (gear icon) in the left sidebar
2. Click **"API"** under Project Settings
3. You'll see:
   - **Project URL** - Copy this
   - **anon public** key - Copy this

### Step 4: Add Keys to Your Project

Create/update `.env.local` in your project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Replace** `your-project-id` and `your-anon-key-here` with your actual values!

### Step 5: Set Up the Database Schema

1. In Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Copy the entire contents of `supabase/schema.sql` from your project
4. Paste it into the SQL editor
5. Click **"Run"** (or press Ctrl+Enter)
6. You should see: ✅ **Success. No rows returned**

This creates all the tables:
- `users` - User profiles
- `addresses` - Shipping addresses
- `products` - Product catalog
- `orders` - Order history
- `wishlist` - User wishlists
- `cart` - Shopping carts

### Step 6: Configure Email Authentication

1. In Supabase dashboard, go to **"Authentication"** → **"Providers"**
2. Make sure **"Email"** is enabled
3. Under **"Email Auth"**:
   - ✅ Enable email confirmations (optional - disable for testing)
   - Set **"Site URL"**: `http://localhost:3000`
   - Set **"Redirect URLs"**: `http://localhost:3000/**`

### Step 7: Test the Connection

1. Restart your Next.js dev server:
   ```powershell
   # Stop the current server (Ctrl+C)
   npm run dev
   ```

2. Go to http://localhost:3000
3. Click the **user icon**
4. Try to **register** a new account
5. It should work! 🎉

---

## 🧪 Verify Everything Works

### Test Registration

1. Click user icon → **"Sign Up"**
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
3. Click **"Create Account"**
4. You should be logged in!

### Check Supabase Dashboard

1. Go to **"Authentication"** → **"Users"** in Supabase
2. You should see your new user!
3. Go to **"Table Editor"** → **"users"**
4. You should see the user profile!

---

## 🎯 What's Different from MongoDB?

### Before (MongoDB + Custom Backend):
```
Frontend → Backend API → MongoDB
         ↓ JWT tokens
         ↓ Custom auth logic
```

### Now (Supabase):
```
Frontend → Supabase (Auth + Database)
         ↓ Built-in auth
         ↓ Row Level Security
```

### Benefits:
- ✅ **No backend server needed** - Supabase handles it
- ✅ **Built-in authentication** - Email, OAuth, magic links
- ✅ **Secure by default** - Row Level Security policies
- ✅ **Real-time** - Optional real-time subscriptions
- ✅ **Free tier** - 500MB database, 50MB file storage
- ✅ **Auto-scaling** - Handles traffic spikes
- ✅ **Backups** - Automatic daily backups

---

## 📊 Database Structure

### Users Table
```sql
users (
  id UUID PRIMARY KEY,
  email TEXT,
  name TEXT,
  role TEXT ('user' or 'admin'),
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### Addresses Table
```sql
addresses (
  id UUID PRIMARY KEY,
  user_id UUID → users(id),
  name, phone, street, city, state, zip_code, country,
  is_default BOOLEAN
)
```

### Orders Table
```sql
orders (
  id UUID PRIMARY KEY,
  user_id UUID → users(id),
  total DECIMAL,
  status TEXT,
  items JSONB,
  shipping_address JSONB
)
```

---

## 🔒 Security Features

### Row Level Security (RLS)

All tables have RLS enabled:

- **Users** can only view/edit their own profile
- **Addresses** can only be managed by the owner
- **Orders** can only be viewed by the owner (admins can see all)
- **Products** can be viewed by anyone, edited by admins only
- **Cart/Wishlist** can only be managed by the owner

### Authentication

- Passwords are hashed automatically
- JWT tokens managed by Supabase
- Secure session management
- Email verification (optional)

---

## 🛠️ Common Tasks

### Make a User an Admin

1. Go to **"Table Editor"** → **"users"**
2. Find your user
3. Click to edit
4. Change `role` from `user` to `admin`
5. Save

### Add Sample Products

1. Go to **"Table Editor"** → **"products"**
2. Click **"Insert"** → **"Insert row"**
3. Fill in:
   - name: `Modern Sofa`
   - price: `2499.00`
   - category: `Living Room`
   - stock: `10`
   - is_active: `true`
4. Click **"Save"**

### View User Orders

1. Go to **"Table Editor"** → **"orders"**
2. You'll see all orders
3. Filter by `user_id` to see specific user's orders

---

## 🐛 Troubleshooting

### "Invalid API key" Error

- Check `.env.local` has correct `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Restart Next.js dev server after changing `.env.local`

### "User already registered" Error

- User already exists with that email
- Try a different email or login instead

### "Failed to create profile" Error

- Check SQL schema was run successfully
- Verify `users` table exists in Supabase
- Check RLS policies allow insert

### Can't See Data in Tables

- Check Row Level Security policies
- Make sure you're logged in
- Admins need `role = 'admin'` in users table

---

## 📚 Next Steps

### Optional Enhancements

1. **Email Verification**
   - Enable in Authentication → Providers → Email
   - Customize email templates

2. **OAuth Providers**
   - Add Google, GitHub, Facebook login
   - Configure in Authentication → Providers

3. **File Storage**
   - Use Supabase Storage for product images
   - User avatars

4. **Real-time**
   - Subscribe to order updates
   - Live cart synchronization

---

## 🎉 You're All Set!

Your authentication now uses Supabase:
- ✅ No backend server needed
- ✅ Secure authentication
- ✅ PostgreSQL database
- ✅ Row Level Security
- ✅ Free tier

**Test it now**: Click the user icon and create an account!

---

## 📖 Resources

- **Supabase Docs**: https://supabase.com/docs
- **Auth Guide**: https://supabase.com/docs/guides/auth
- **Database Guide**: https://supabase.com/docs/guides/database
- **RLS Guide**: https://supabase.com/docs/guides/auth/row-level-security

---

**Need help?** Check the Supabase dashboard for logs and errors!
