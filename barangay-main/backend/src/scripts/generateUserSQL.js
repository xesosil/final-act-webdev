// Script to generate SQL INSERT statements with bcrypt hashes
// Run with: node src/scripts/generateUserSQL.js

const bcrypt = require('bcryptjs');

async function generateSQL() {
  try {
    const adminHash = await bcrypt.hash('admin123', 10);
    const staffHash = await bcrypt.hash('staff123', 10);

    const sql = `
-- Insert default admin user (password: admin123)
INSERT INTO users (username, password, full_name, email, role) 
VALUES ('admin', '${adminHash}', 'Administrator', 'admin@barangay.gov', 'admin')
ON DUPLICATE KEY UPDATE 
  password = VALUES(password),
  full_name = VALUES(full_name),
  email = VALUES(email),
  role = VALUES(role);

-- Insert default staff user (password: staff123)
INSERT INTO users (username, password, full_name, email, role) 
VALUES ('staff', '${staffHash}', 'Staff Member', 'staff@barangay.gov', 'staff')
ON DUPLICATE KEY UPDATE 
  password = VALUES(password),
  full_name = VALUES(full_name),
  email = VALUES(email),
  role = VALUES(role);
`;

    console.log(sql);
    process.exit(0);
  } catch (err) {
    console.error('Error generating SQL:', err);
    process.exit(1);
  }
}

generateSQL();

