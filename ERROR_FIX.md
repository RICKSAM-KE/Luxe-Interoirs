# 🚨 Error Fix Guide

## Current Error

You're seeing an error because **Supabase is not configured yet**.

---

## ✅ Quick Fix (2 Minutes)

### Option 1: Set Up Supabase (Recommended)

Follow these steps from `SUPABASE_QUICKSTART.md`:

1. **Go to https://supabase.com** and sign up (free)
2. **Create new project** (wait 2-3 minutes)
3. **Get API keys**: Settings → API
4. **Update `.env.local`** with your keys:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-key-here
   ```
5. **Restart dev server**: Stop (Ctrl+C) and run `npm run dev`

### Option 2: Use Old MongoDB Backend (Temporary)

If you want to use the old MongoDB backend instead:

1. **Restore old AuthContext**:
   - The old version used JWT tokens and backend API
   - You'll need to start the backend server
   - See `BACKEND_START_GUIDE.md`

---

## 🎯 What's Happening

The app is trying to use Supabase for authentication, but:
- ❌ No Supabase URL configured
- ❌ No Supabase API key configured

The error message should say:
> "Supabase is not configured. Please follow the setup guide in SUPABASE_SETUP.md"

---

## 📝 Check Your .env.local

Your `.env.local` file should look like this:

```bash
# Supabase Configuration (REQUIRED)
# Get these from https://supabase.com after creating a project
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Don't use placeholder values!** Get real keys from Supabase.

---

## 🔍 Where to Find Supabase Keys

1. Go to your Supabase project
2. Click **Settings** (gear icon)
3. Click **API**
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🐛 Still Getting Errors?

### Error: "Invalid API key"
- Make sure you copied the full key (it's very long)
- No extra spaces or quotes
- Restart dev server after changing .env.local

### Error: "Failed to fetch"
- Check your internet connection
- Verify Supabase project is active
- Check Supabase dashboard for outages

### Error: "Table doesn't exist"
- Run the SQL schema in Supabase
- See `SUPABASE_SETUP.md` Step 4

---

## 📚 Full Documentation

- **Quick Start**: `SUPABASE_QUICKSTART.md`
- **Detailed Setup**: `SUPABASE_SETUP.md`
- **Database Schema**: `supabase/schema.sql`

---

## 🆘 Need Help?

1. Check browser console (F12) for detailed errors
2. Check Supabase dashboard logs
3. Verify .env.local has correct keys
4. Make sure dev server restarted after changing .env.local

---

**TL;DR**: Set up Supabase (5 min) or use old MongoDB backend. See `SUPABASE_QUICKSTART.md` for step-by-step instructions.
