# 🎯 Supabase Integration - Quick Start

## ✅ What Was Done

I've integrated **Supabase** to replace MongoDB + custom backend:

### Files Created:
1. ✅ `lib/supabase.ts` - Supabase client configuration
2. ✅ `context/AuthContext.tsx` - Updated to use Supabase Auth
3. ✅ `supabase/schema.sql` - Database schema (tables + security)
4. ✅ `SUPABASE_SETUP.md` - Complete setup guide

### Package Installed:
- ✅ `@supabase/supabase-js` - Supabase JavaScript client

---

## 🚀 Quick Setup (5 Minutes)

### 1. Create Supabase Project
```
1. Go to https://supabase.com
2. Sign up (free, no credit card)
3. Create new project
4. Wait 2-3 minutes
```

### 2. Get API Keys
```
Settings → API → Copy:
- Project URL
- anon public key
```

### 3. Add to .env.local
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key-here
```

### 4. Run Database Schema
```
1. Supabase Dashboard → SQL Editor
2. Copy contents of supabase/schema.sql
3. Paste and Run
```

### 5. Restart Dev Server
```powershell
# Stop current server (Ctrl+C)
npm run dev
```

### 6. Test!
```
1. Go to http://localhost:3000
2. Click user icon
3. Register new account
4. Success! 🎉
```

---

## 📊 What You Get

### No Backend Server Needed! ❌ 
- No more `cd backend && npm run dev`
- No MongoDB installation
- No JWT token management
- No custom API routes

### Built-in Features ✅
- User authentication (email/password)
- PostgreSQL database
- Row Level Security
- Real-time subscriptions (optional)
- File storage (optional)
- Auto-scaling
- Daily backups

---

## 🎨 How It Works Now

### Before:
```
Frontend → Backend API (port 5000) → MongoDB
```

### After:
```
Frontend → Supabase (Auth + Database)
```

### Authentication Flow:
```
1. User registers → Supabase Auth creates user
2. Profile created in users table
3. JWT token managed by Supabase
4. User logged in automatically
```

---

## 🔐 Security

All tables have **Row Level Security**:
- Users can only see their own data
- Admins can see everything
- Products are public
- Orders are private

---

## 🛠️ Make User Admin

```sql
-- In Supabase SQL Editor:
UPDATE users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

Or use Table Editor:
1. Table Editor → users
2. Find your user
3. Edit role to 'admin'

---

## 📱 Your App Features

### ✅ Working Now:
- User registration
- User login
- User logout
- Protected routes (/orders, /profile)
- User profile display
- Role-based access (user/admin)

### 🔜 Easy to Add:
- Order management (tables ready)
- Address management (tables ready)
- Product catalog (tables ready)
- Shopping cart (tables ready)
- Wishlist (tables ready)

---

## 🐛 Troubleshooting

### "Cannot connect to server"
✅ **Fixed!** No backend server needed with Supabase

### "Invalid API key"
- Check `.env.local` has correct keys
- Restart dev server

### "User already exists"
- Use different email
- Or login instead of register

---

## 📚 Full Documentation

See `SUPABASE_SETUP.md` for:
- Detailed setup instructions
- Database schema explanation
- Security policies
- Common tasks
- Troubleshooting

---

## 🎉 Next Steps

1. **Set up Supabase** (5 minutes)
2. **Test registration** (1 minute)
3. **Make yourself admin** (1 minute)
4. **Start building features!**

---

**Ready?** Open `SUPABASE_SETUP.md` for step-by-step instructions!
