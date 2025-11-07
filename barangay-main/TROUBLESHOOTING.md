# Troubleshooting Guide

## Backend Server Not Running (ERR_CONNECTION_REFUSED)

### Symptoms
- Console error: `ERR_CONNECTION_REFUSED`
- Cannot login
- Frontend cannot connect to `http://localhost:4000`

### Solution

1. **Make sure XAMPP MySQL is running**
   - Open XAMPP Control Panel
   - Start MySQL service (green = running)

2. **Start the Backend Server**
   ```bash
   cd barangay-main/backend
   npm run dev
   ```
   
   You should see:
   ```
   ✅ Server running on port 4000
   ```

3. **Verify .env file exists**
   - Location: `barangay-main/backend/.env`
   - Should contain:
     ```env
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=
     DB_DATABASE=barangay_bis
     DB_PORT=3306
     PORT=4000
     JWT_SECRET=your-secret-key-change-in-production
     ```

4. **Check Database Connection**
   - Make sure database `barangay_bis` exists
   - Verify `users` table exists
   - Run: `node src/scripts/createDefaultUsers.js` to create users

5. **Test Backend**
   - Open browser: `http://localhost:4000`
   - Should see: "Barangay Information System API is running ✅"

### Common Issues

#### Port 4000 Already in Use
- Change `PORT=4001` in `.env` file
- Update frontend API URL if needed

#### Database Connection Error
- Check XAMPP MySQL is running
- Verify database credentials in `.env`
- Make sure `barangay_bis` database exists

#### Module Not Found Errors
```bash
cd barangay-main/backend
npm install
```

## Quick Fix Checklist

- [ ] XAMPP MySQL service is running
- [ ] `.env` file exists in `barangay-main/backend/`
- [ ] Database `barangay_bis` exists
- [ ] Backend server is running (`npm run dev`)
- [ ] Can access `http://localhost:4000` in browser
- [ ] Default users created (`node src/scripts/createDefaultUsers.js`)

