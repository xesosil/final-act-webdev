// Quick test script to verify login works
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function testLogin() {
  try {
    console.log('Testing login credentials...\n');

    // Test admin user
    const [adminUsers] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      ['admin']
    );

    if (adminUsers.length === 0) {
      console.log('❌ Admin user not found!');
    } else {
      const admin = adminUsers[0];
      console.log('✅ Admin user found:');
      console.log(`   Username: ${admin.username}`);
      console.log(`   Role: ${admin.role}`);
      console.log(`   Password hash: ${admin.password.substring(0, 20)}...`);
      
      // Test password
      const isAdminValid = await bcrypt.compare('admin123', admin.password);
      console.log(`   Password 'admin123' valid: ${isAdminValid ? '✅ YES' : '❌ NO'}`);
      console.log('');
    }

    // Test staff user
    const [staffUsers] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      ['staff']
    );

    if (staffUsers.length === 0) {
      console.log('❌ Staff user not found!');
    } else {
      const staff = staffUsers[0];
      console.log('✅ Staff user found:');
      console.log(`   Username: ${staff.username}`);
      console.log(`   Role: ${staff.role}`);
      console.log(`   Password hash: ${staff.password.substring(0, 20)}...`);
      
      // Test password
      const isStaffValid = await bcrypt.compare('staff123', staff.password);
      console.log(`   Password 'staff123' valid: ${isStaffValid ? '✅ YES' : '❌ NO'}`);
    }

    process.exit(0);
  } catch (err) {
    console.error('Error testing login:', err);
    process.exit(1);
  }
}

testLogin();

