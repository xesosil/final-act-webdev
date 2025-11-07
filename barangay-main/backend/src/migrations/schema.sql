CREATE DATABASE IF NOT EXISTS barangay_bis;
USE barangay_bis;

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  role ENUM('admin', 'staff') DEFAULT 'staff',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
-- IMPORTANT: The password hash below is a temporary placeholder.
-- After running this schema, you MUST execute: node src/scripts/createDefaultUsers.js
-- This script will create/update both admin and staff users with properly hashed bcrypt passwords.
-- Alternatively, you can create users via the /api/auth/register endpoint (admin only).
INSERT INTO users (username, password, full_name, email, role) 
VALUES ('admin', '$2a$10$TemporaryPlaceholderHashForAdmin123PleaseRunScript', 'Administrator', 'admin@barangay.gov', 'admin')
ON DUPLICATE KEY UPDATE 
  username = username;

-- Insert default staff user (password: staff123)
-- IMPORTANT: The password hash below is a temporary placeholder.
-- After running this schema, you MUST execute: node src/scripts/createDefaultUsers.js
-- This script will create/update both admin and staff users with properly hashed bcrypt passwords.
INSERT INTO users (username, password, full_name, email, role) 
VALUES ('staff', '$2a$10$TemporaryPlaceholderHashForStaff123PleaseRunScript', 'Staff Member', 'staff@barangay.gov', 'staff')
ON DUPLICATE KEY UPDATE 
  username = username;

CREATE TABLE IF NOT EXISTS residents (
id INT AUTO_INCREMENT PRIMARY KEY,
first_name VARCHAR(100) NOT NULL,
last_name VARCHAR(100) NOT NULL,
middle_name VARCHAR(100),
dob DATE,
gender ENUM('Male','Female','Other'),
civil_status VARCHAR(50),
place_of_birth VARCHAR(200),
address VARCHAR(255),
household_no VARCHAR(50),
phone VARCHAR(50),
email VARCHAR(100),
photo VARCHAR(255),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);