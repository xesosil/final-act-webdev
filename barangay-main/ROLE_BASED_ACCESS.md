# Role-Based Access Control (RBAC) Implementation

## Overview
The system now implements role-based access control with two roles:
- **Admin**: Full access - can view, create, edit, and delete users and residents
- **Staff**: View-only access - can only view users and residents (no edit/delete)

## Database Schema

### Users Table
The `users` table has been updated with the following role enum:
- `admin` - Administrator with full access
- `staff` - Staff member with view-only access

Default role for new users is `staff`.

## Backend Implementation

### Authentication Middleware
- `verifyToken`: Verifies JWT token and attaches user info to request
- `requireAdmin`: Ensures only admin users can access protected routes

### Protected Routes

#### Residents Routes (`/api/residents`)
- **GET** `/` - View all residents (all authenticated users)
- **GET** `/:id` - View single resident (all authenticated users)
- **POST** `/` - Create resident (**Admin only**)
- **PUT** `/:id` - Update resident (**Admin only**)
- **DELETE** `/:id` - Delete resident (**Admin only**)

#### Users Routes (`/api/users`)
All routes require **Admin** access:
- **GET** `/` - Get all users
- **GET** `/:id` - Get single user
- **POST** `/` - Create new user
- **PUT** `/:id` - Update user
- **DELETE** `/:id` - Delete user

### Controllers
- `authController.js`: Handles login, registration, and middleware
- `usersController.js`: Handles user CRUD operations (admin only)

## Frontend Implementation

### Role-Based UI Components

#### ResidentsPage
- **Admin**: Can see "Add Resident" button and Edit/Delete buttons for each resident
- **Staff**: Can only view the residents table (no action buttons)

#### UsersPage
- **Admin only**: Full user management interface
  - View all users
  - Create new users
  - Edit existing users
  - Delete users (cannot delete own account)
  - Change user roles

#### App.jsx Navigation
- **Admin**: Sees "Users" menu item in navbar
- **Staff**: Does not see "Users" menu item
- Both see user info (name and role) in navbar

### API Functions
- `authApi.js`: Authentication functions including `isAdmin()` helper
- `usersApi.js`: User management API calls (admin only)
- All API files include token interceptors for authentication

## Usage

### Creating Users

#### Via Script (Admin User)
```bash
cd backend
node src/scripts/createAdmin.js
```
Creates default admin:
- Username: `admin`
- Password: `admin123`

#### Via API (Admin Only)
```javascript
POST /api/users
{
  "username": "staff1",
  "password": "password123",
  "full_name": "Staff Member",
  "email": "staff@barangay.gov",
  "role": "staff"
}
```

### Role Permissions Summary

| Action | Admin | Staff |
|--------|-------|-------|
| View Residents | ✅ | ✅ |
| Create Resident | ✅ | ❌ |
| Edit Resident | ✅ | ❌ |
| Delete Resident | ✅ | ❌ |
| View Users | ✅ | ❌ |
| Create User | ✅ | ❌ |
| Edit User | ✅ | ❌ |
| Delete User | ✅ | ❌ |

## Security Features

1. **JWT Token Authentication**: All routes require valid JWT token
2. **Role-Based Middleware**: Backend enforces role restrictions
3. **Frontend UI Hiding**: Buttons/actions hidden for non-admin users
4. **API-Level Protection**: Even if frontend is bypassed, backend blocks unauthorized actions
5. **Self-Protection**: Users cannot delete their own accounts

## Testing

### Test Admin Access
1. Login as admin
2. Verify "Users" menu appears
3. Verify "Add Resident" button appears
4. Verify Edit/Delete buttons appear on residents
5. Try creating/editing/deleting users

### Test Staff Access
1. Login as staff
2. Verify "Users" menu does NOT appear
3. Verify "Add Resident" button does NOT appear
4. Verify Edit/Delete buttons do NOT appear on residents
5. Verify staff can still view all data

## Migration Notes

If you have existing users with the old `user` role:
```sql
UPDATE users SET role = 'staff' WHERE role = 'user';
```

Or manually update users in the Users management page (admin only).

