// Script to create default admin and staff users
// Run with: node src/scripts/createDefaultUsers.js

import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

async function createDefaultUsers() {
  try {
    const users = [
      {
        username: 'admin',
        password: 'admin123',
        full_name: 'Administrator',
        email: 'admin@barangay.gov',
        role: 'admin',
      },
      {
        username: 'staff',
        password: 'staff123',
        full_name: 'Staff Member',
        email: 'staff@barangay.gov',
        role: 'staff',
      },
    ];

    for (const userData of users) {
      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);

      // Check if user already exists
      const [existingUsers] = await pool.query(
        'SELECT * FROM users WHERE username = ?',
        [userData.username]
      );

      if (existingUsers.length > 0) {
        console.log(`${userData.username} user already exists. Updating password...`);
        await pool.query(
          'UPDATE users SET password = ?, full_name = ?, email = ?, role = ? WHERE username = ?',
          [
            hashedPassword,
            userData.full_name,
            userData.email,
            userData.role,
            userData.username,
          ]
        );
        console.log(`✅ ${userData.username} password updated successfully!`);
      } else {
        // Insert new user
        await pool.query(
          `INSERT INTO users (username, password, full_name, email, role) 
           VALUES (?, ?, ?, ?, ?)`,
          [
            userData.username,
            hashedPassword,
            userData.full_name,
            userData.email,
            userData.role,
          ]
        );
        console.log(`✅ ${userData.username} user created successfully!`);
      }

      console.log(`   Username: ${userData.username}`);
      console.log(`   Password: ${userData.password}`);
      console.log(`   Role: ${userData.role}`);
      console.log('');
    }

    console.log('✅ All default users created/updated successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error creating default users:', err);
    process.exit(1);
  }
}

createDefaultUsers();

