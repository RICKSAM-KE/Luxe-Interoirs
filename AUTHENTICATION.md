# Authentication & Authorization System

## Overview

This e-commerce application now has a complete JWT-based authentication and authorization system with role-based access control.

## Features

### ✅ Implemented Features

1. **User Registration & Login**
   - Secure password hashing with bcrypt
   - JWT token generation and validation
   - Email validation
   - Password minimum length requirement (6 characters)

2. **Authentication Context**
   - Global auth state management
   - Persistent login (localStorage)
   - Auto-load user on app start
   - Login, register, and logout functions

3. **Protected Routes**
   - Component wrapper for authenticated-only pages
   - Admin-only route protection
   - Automatic redirect for unauthorized access

4. **User Interface**
   - Account modal with login/register forms
   - Error handling and loading states
   - User profile display when logged in
   - Sign out functionality
   - User name display in navbar

5. **Role-Based Access Control**
   - User role: `user` (default)
   - Admin role: `admin`
   - Backend middleware for role verification

## File Structure

```
├── context/
│   ├── AuthContext.tsx          # Authentication state management
│   └── CartContext.tsx           # Cart state management
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.tsx   # Route protection component
│   └── ui/
│       └── AccountModal.tsx      # Login/Register/Account UI
├── lib/
│   └── api.ts                    # API utility functions
└── backend/
    ├── models/
    │   └── User.js               # User model with password hashing
    ├── routes/
    │   └── auth.js               # Auth routes (login, register, me)
    └── middleware/
        └── auth.js               # JWT verification middleware
```

## Usage

### 1. User Registration

```typescript
import { useAuth } from "@/context/AuthContext";

function MyComponent() {
  const { register } = useAuth();
  
  const handleRegister = async () => {
    try {
      await register("John Doe", "john@example.com", "password123");
      // User is now logged in
    } catch (error) {
      console.error(error.message);
    }
  };
}
```

### 2. User Login

```typescript
import { useAuth } from "@/context/AuthContext";

function MyComponent() {
  const { login } = useAuth();
  
  const handleLogin = async () => {
    try {
      await login("john@example.com", "password123");
      // User is now logged in
    } catch (error) {
      console.error(error.message);
    }
  };
}
```

### 3. Check Authentication Status

```typescript
import { useAuth } from "@/context/AuthContext";

function MyComponent() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user.name}!</p>
      ) : (
        <p>Please log in</p>
      )}
      
      {isAdmin && <p>You have admin access</p>}
    </div>
  );
}
```

### 4. Protect Routes

```typescript
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div>
        <h1>My Profile</h1>
        {/* Only authenticated users can see this */}
      </div>
    </ProtectedRoute>
  );
}
```

### 5. Admin-Only Routes

```typescript
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function AdminDashboard() {
  return (
    <ProtectedRoute requireAdmin>
      <div>
        <h1>Admin Dashboard</h1>
        {/* Only admin users can see this */}
      </div>
    </ProtectedRoute>
  );
}
```

### 6. Make Authenticated API Requests

```typescript
import { apiRequest, orderAPI } from "@/lib/api";

// Using the helper functions
const orders = await orderAPI.getMyOrders();

// Or make custom authenticated requests
const data = await apiRequest("/custom-endpoint", {
  method: "POST",
  requiresAuth: true,
  body: JSON.stringify({ data: "value" }),
});
```

### 7. Logout

```typescript
import { useAuth } from "@/context/AuthContext";

function MyComponent() {
  const { logout } = useAuth();
  
  const handleLogout = () => {
    logout();
    // User is now logged out, token removed
  };
}
```

## API Endpoints

### Public Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Protected Endpoints

- `GET /api/auth/me` - Get current user profile
- `GET /api/orders/my-orders` - Get user's orders
- `POST /api/orders` - Create new order
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/addresses` - Add new address

### Admin-Only Endpoints

- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update any user
- `DELETE /api/users/:id` - Delete user
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id/status` - Update order status

## Backend Middleware Usage

### Protect Routes

```javascript
const { protect } = require('../middleware/auth');

router.get('/profile', protect, getUserProfile);
```

### Admin-Only Routes

```javascript
const { protect, authorize } = require('../middleware/auth');

router.get('/users', protect, authorize('admin'), getAllUsers);
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt before storage
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 7 days (configurable)
4. **HTTP-Only Recommended**: For production, consider using HTTP-only cookies
5. **HTTPS Required**: Always use HTTPS in production
6. **Input Validation**: Email format and password length validation
7. **Role-Based Access**: Separate user and admin permissions

## Next Steps

### Recommended Enhancements

1. **Email Verification**
   - Send verification email on registration
   - Verify email before allowing login

2. **Password Reset**
   - Forgot password functionality
   - Reset token generation and validation

3. **Refresh Tokens**
   - Implement refresh token rotation
   - Extend session without re-login

4. **OAuth Integration**
   - Google Sign-In
   - Facebook Login
   - GitHub OAuth

5. **Two-Factor Authentication**
   - SMS or email OTP
   - Authenticator app support

6. **Session Management**
   - View active sessions
   - Revoke sessions remotely

7. **Account Security**
   - Password strength meter
   - Login history
   - Suspicious activity alerts

## Testing

### Create Test User

```bash
# Using the API directly
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create Admin User

You'll need to manually update the user role in MongoDB:

```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## Troubleshooting

### Issue: "Not authorized" error

- Check if token is being sent in Authorization header
- Verify token hasn't expired
- Ensure JWT_SECRET matches between frontend and backend

### Issue: User not persisting after refresh

- Check localStorage for token
- Verify AuthProvider is wrapping the app
- Check browser console for errors

### Issue: Can't access admin routes

- Verify user role is set to "admin" in database
- Check if `requireAdmin` prop is set correctly
- Ensure user is logged in

## Environment Variables

See `ENV_SETUP.md` for complete environment configuration.

## Support

For issues or questions, check the backend logs and browser console for detailed error messages.
