// Script to add photo column to existing residents table
// Run with: node src/scripts/addPhotoColumn.js

import pool from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

async function addPhotoColumn() {
  try {
    console.log('Adding photo column to residents table...');

    // Check if column already exists
    const [columns] = await pool.query(
      `SELECT COLUMN_NAME 
       FROM INFORMATION_SCHEMA.COLUMNS 
       WHERE TABLE_SCHEMA = ? 
       AND TABLE_NAME = 'residents' 
       AND COLUMN_NAME = 'photo'`,
      [process.env.DB_DATABASE || 'barangay_bis']
    );

    if (columns.length > 0) {
      console.log('✅ Photo column already exists in residents table.');
      process.exit(0);
    }

    // Add the column
    await pool.query(
      `ALTER TABLE residents 
       ADD COLUMN photo VARCHAR(255) NULL AFTER email`
    );

    console.log('✅ Photo column added successfully to residents table!');
    process.exit(0);
  } catch (err) {
    console.error('Error adding photo column:', err);
    process.exit(1);
  }
}

addPhotoColumn();

