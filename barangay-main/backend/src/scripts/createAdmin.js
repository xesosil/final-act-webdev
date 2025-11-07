// Script to create an admin user
// Run with: node src/scripts/createAdmin.js

import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

async function createAdmin() {
  try {
    const username = 'admin';
    const password = 'admin123';
    const full_name = 'Administrator';
    const email = 'admin@barangay.gov';
    const role = 'admin';

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if user already exists
    const [existingUsers] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (existingUsers.length > 0) {
      console.log('Admin user already exists. Updating password...');
      await pool.query(
        'UPDATE users SET password = ? WHERE username = ?',
        [hashedPassword, username]
      );
      console.log('✅ Admin password updated successfully!');
      console.log(`Username: ${username}`);
      console.log(`Password: ${password}`);
    } else {
      // Insert new admin user
      await pool.query(
        `INSERT INTO users (username, password, full_name, email, role) 
         VALUES (?, ?, ?, ?, ?)`,
        [username, hashedPassword, full_name, email, role]
      );
      console.log('✅ Admin user created successfully!');
      console.log(`Username: ${username}`);
      console.log(`Password: ${password}`);
    }

    process.exit(0);
  } catch (err) {
    console.error('Error creating admin user:', err);
    process.exit(1);
  }
}

createAdmin();

