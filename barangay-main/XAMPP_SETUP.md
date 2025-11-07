# XAMPP Setup Guide for Barangay Information System

## Prerequisites
- XAMPP installed and running
- MySQL service started in XAMPP Control Panel
- Node.js installed (for backend)

## Database Setup (XAMPP/phpMyAdmin)

### Option 1: Using phpMyAdmin (Recommended)

1. **Start XAMPP Services**
   - Open XAMPP Control Panel
   - Start **Apache** and **MySQL** services

2. **Access phpMyAdmin**
   - Open your browser and go to: `http://localhost/phpmyadmin`
   - Or click "Admin" button next to MySQL in XAMPP Control Panel

3. **Import the Schema**
   - Click on "Import" tab in phpMyAdmin
   - Click "Choose File" and select: `barangay-main/backend/src/migrations/schema.sql`
   - Click "Go" to import
   - This will create the database `barangay_bis` and all tables

4. **Verify Database**
   - Check that `barangay_bis` database exists
   - Check that `users` and `residents` tables are created
   - You should see two users with placeholder passwords

### Option 2: Using MySQL Command Line (XAMPP)

1. **Open MySQL Command Line**
   - Navigate to XAMPP MySQL directory:
     ```
     cd C:\xampp\mysql\bin
     ```
   - Or use XAMPP Shell from Control Panel

2. **Run the Schema**
   ```bash
   mysql -u root -p < "C:\Users\Lenovo\Downloads\login\barangay-main\backend\src\migrations\schema.sql"
   ```
   - Default XAMPP MySQL root password is usually empty (just press Enter)
   - Or use your configured password

## Setting Up User Passwords

After importing the schema, you need to run the script to set proper password hashes:

1. **Navigate to Backend Directory**
   ```bash
   cd C:\Users\Lenovo\Downloads\login\barangay-main\backend
   ```

2. **Install Dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Configure Database Connection**
   - Create or edit `.env` file in `barangay-main/backend/`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_DATABASE=barangay_bis
   DB_PORT=3306
   PORT=4000
   JWT_SECRET=your-secret-key-change-in-production
   ```
   - Note: XAMPP default MySQL root password is usually empty

4. **Run User Creation Script**
   ```bash
   node src/scripts/createDefaultUsers.js
   ```

   This will create/update:
   - **Admin User**: `admin` / `admin123`
   - **Staff User**: `staff` / `staff123`

## Backend Configuration

### Update .env File
Make sure your `.env` file in `barangay-main/backend/` has:

```env
# Database Configuration (XAMPP MySQL)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=barangay_bis
DB_PORT=3306

# Server Configuration
PORT=4000

# JWT Secret (Change this in production!)
JWT_SECRET=your-secret-key-change-in-production
```

**Important**: 
- If you set a MySQL root password in XAMPP, update `DB_PASSWORD` accordingly
- Default XAMPP MySQL root password is usually empty (blank)

## Starting the Backend Server

1. **Navigate to Backend Directory**
   ```bash
   cd C:\Users\Lenovo\Downloads\login\barangay-main\backend
   ```

2. **Start the Server**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

3. **Verify Server is Running**
   - You should see: `✅ Server running on port 4000`
   - Test by visiting: `http://localhost:4000`

## Troubleshooting

### MySQL Connection Issues

**Problem**: Cannot connect to MySQL
- **Solution**: Make sure MySQL service is running in XAMPP Control Panel
- Check if port 3306 is available
- Verify database credentials in `.env` file

**Problem**: Access denied for user 'root'
- **Solution**: 
  - Check if MySQL root password is set in XAMPP
  - Update `DB_PASSWORD` in `.env` file
  - Or reset MySQL password in XAMPP

### Database Not Found

**Problem**: Database `barangay_bis` does not exist
- **Solution**: 
  - Import the schema.sql file again in phpMyAdmin
  - Or manually create database in phpMyAdmin and import tables

### Port Already in Use

**Problem**: Port 4000 is already in use
- **Solution**: 
  - Change `PORT=4000` to another port (e.g., `PORT=4001`) in `.env`
  - Update frontend API URL accordingly

## Default Login Credentials

After running `createDefaultUsers.js`:

- **Admin Account**:
  - Username: `admin`
  - Password: `admin123`
  - Role: Admin (full access)

- **Staff Account**:
  - Username: `staff`
  - Password: `staff123`
  - Role: Staff (view-only)

**⚠️ IMPORTANT**: Change these default passwords immediately in production!

## Quick Setup Checklist

- [ ] XAMPP MySQL service is running
- [ ] Database `barangay_bis` created (via phpMyAdmin or command line)
- [ ] Tables `users` and `residents` exist
- [ ] Backend `.env` file configured with correct database credentials
- [ ] Backend dependencies installed (`npm install`)
- [ ] Default users created (`node src/scripts/createDefaultUsers.js`)
- [ ] Backend server running (`npm run dev`)
- [ ] Can login with admin/staff credentials

## phpMyAdmin Quick Access

- **URL**: `http://localhost/phpmyadmin`
- **Default Username**: `root`
- **Default Password**: (usually empty/blank)

## Next Steps

1. Start frontend development server
2. Test login with admin credentials
3. Test login with staff credentials
4. Verify role-based access control is working
5. Create additional users via Users management page (admin only)

