# Login System Setup Guide

## Overview
A complete authentication system has been added to your Barangay Information System with:
- Beautiful Material-UI login page
- JWT-based authentication
- Protected routes
- User management

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

This will install the new dependencies:
- `bcryptjs` - for password hashing
- `jsonwebtoken` - for JWT token generation

### 2. Database Setup

#### For XAMPP Users (Recommended)
1. **Start XAMPP MySQL Service**
   - Open XAMPP Control Panel
   - Start MySQL service

2. **Import Schema via phpMyAdmin**
   - Open browser: `http://localhost/phpmyadmin`
   - Click "Import" tab
   - Choose file: `barangay-main/backend/src/migrations/schema.sql`
   - Click "Go" to import

#### For Command Line Users
```bash
# XAMPP MySQL (default password is usually empty)
mysql -u root < src/migrations/schema.sql

# Or if password is set
mysql -u root -p < src/migrations/schema.sql
```

### 3. Create Default Users
You have two options:

**Option A: Using the script (Recommended)**
```bash
node src/scripts/createDefaultUsers.js
```

This will create both:
- **Admin User**: `admin` / `admin123` (full access)
- **Staff User**: `staff` / `staff123` (view-only access)

**Option B: Using the register endpoint**
You can use the `/api/auth/register` endpoint to create users programmatically (admin only after first login).

### 4. Environment Variables
Create a `.env` file in `barangay-main/backend/` with:

**For XAMPP (Default Settings):**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=barangay_bis
DB_PORT=3306
PORT=4000
JWT_SECRET=your-secret-key-change-in-production
```

**Note:** 
- XAMPP MySQL root password is usually empty (blank)
- If you set a MySQL password, update `DB_PASSWORD` accordingly
- Change `JWT_SECRET` to a strong, random string in production!

See `XAMPP_SETUP.md` for detailed XAMPP-specific instructions.

### 5. Start Backend Server
```bash
npm run dev
```

## Frontend Setup

### 1. Install Dependencies
The frontend already has all required dependencies. No additional packages needed.

### 2. Start Frontend
```bash
cd frontend
npm run dev
```

## Usage

### Default Login Credentials
After running the `createDefaultUsers.js` script:

- **Admin Account:**
  - Username: `admin`
  - Password: `admin123`
  - Role: Admin (full access - can edit/delete users and residents)

- **Staff Account:**
  - Username: `staff`
  - Password: `staff123`
  - Role: Staff (view-only - cannot edit/delete)

**⚠️ Important:** Change these default passwords immediately in production!

### Features
- **Login Page:** Beautiful gradient design with Material-UI components
- **Protected Routes:** All pages require authentication
- **Auto-redirect:** Unauthenticated users are redirected to login
- **Token Management:** JWT tokens stored in localStorage
- **Logout:** Logout button in the navbar

### Creating New Users
You can create new users via the register endpoint:
```javascript
POST /api/auth/register
{
  "username": "newuser",
  "password": "password123",
  "full_name": "New User",
  "email": "user@example.com",
  "role": "user" // or "admin"
}
```

## Security Notes
1. **Change JWT_SECRET** in production
2. **Change default admin password** immediately
3. **Use HTTPS** in production
4. **Implement password complexity requirements** if needed
5. **Add rate limiting** for login attempts
6. **Consider adding refresh tokens** for better security

## File Structure

### Frontend
- `src/pages/LoginPage.jsx` - Login page component
- `src/api/authApi.js` - Authentication API functions
- `src/components/ProtectedRoute.jsx` - Route protection component
- `src/App.jsx` - Updated with login route and protection

### Backend
- `src/routes/auth.js` - Authentication routes
- `src/controllers/authController.js` - Authentication logic
- `src/scripts/createAdmin.js` - Admin user creation script
- `src/migrations/schema.sql` - Updated with users table

## Troubleshooting

### Login not working?
1. Check if backend server is running
2. Verify database connection
3. Ensure users table exists
4. Check browser console for errors
5. Verify JWT_SECRET is set

### Token expired?
Tokens expire after 24 hours. User will need to login again.

### Can't access protected routes?
Make sure you're logged in. The system will redirect you to `/login` if not authenticated.

