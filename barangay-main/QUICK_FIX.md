# Quick Fix: Invalid Username or Password

## Issue
Login shows "Invalid username or password" even with correct credentials.

## Solution Steps

### 1. Restart Backend Server
The backend needs to be restarted to pick up the updated user passwords.

**Stop the current server** (Ctrl+C in the terminal where it's running)

**Start it again:**
```bash
cd barangay-main/backend
npm run dev
```

### 2. Verify Users Were Created
The users should already be created, but you can verify:
```bash
cd barangay-main/backend
node src/scripts/createDefaultUsers.js
```

You should see:
```
✅ admin password updated successfully!
✅ staff password updated successfully!
```

### 3. Try Login Again
Use these exact credentials (case-sensitive):
- **Admin**: `admin` / `admin123`
- **Staff**: `staff` / `staff123`

### 4. Check Backend Console
When you try to login, check the backend terminal. You should see debug messages like:
```
Login attempt: { username: 'admin', passwordLength: 8 }
User found: YES
Password valid: true
```

### 5. Common Issues

#### Username has extra spaces
- Make sure there are no spaces before/after the username
- The backend now trims whitespace automatically

#### Wrong case
- Username is case-sensitive: `admin` not `Admin` or `ADMIN`

#### Password has extra characters
- Make sure you're typing exactly: `admin123` (no spaces)

#### Backend not running
- Make sure the backend server is running on port 4000
- Check: `http://localhost:4000` should show "Barangay Information System API is running ✅"

#### Database connection issue
- Make sure XAMPP MySQL is running
- Check `.env` file has correct database credentials

### 6. Test Directly
You can test the login API directly using curl or Postman:
```bash
POST http://localhost:4000/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

## Still Not Working?

1. Check backend console for error messages
2. Verify database has users:
   - Open phpMyAdmin: `http://localhost/phpmyadmin`
   - Select `barangay_bis` database
   - Check `users` table has admin and staff users
3. Check browser console for network errors
4. Make sure backend is running on the correct port (4000)

