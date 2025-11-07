import pool from '../config/db.js';
import bcrypt from 'bcryptjs';

// Get all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, username, full_name, email, role, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get single user by ID
export const getUserById = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, username, full_name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [req.params.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);
  } catch (err) {
    console.error('Get user error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Create new user (admin only)
export const createUser = async (req, res) => {
  try {
    const { username, password, full_name, email, role = 'staff' } = req.body;

    if (!username || !password || !full_name) {
      return res.status(400).json({ message: 'Username, password, and full name are required' });
    }

    // Validate role
    if (role !== 'admin' && role !== 'staff') {
      return res.status(400).json({ message: 'Invalid role. Must be admin or staff' });
    }

    // Check if username already exists
    const [existingUsers] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const [result] = await pool.query(
      `INSERT INTO users (username, password, full_name, email, role) 
       VALUES (?, ?, ?, ?, ?)`,
      [username, hashedPassword, full_name, email || null, role]
    );

    // Get created user without password
    const [newUser] = await pool.query(
      'SELECT id, username, full_name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      message: 'User created successfully',
      user: newUser[0],
    });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user (admin only)
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, password, full_name, email, role } = req.body;

    // Check if user exists
    const [users] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updateFields = [];
    const updateValues = [];

    if (username) {
      // Check if username is already taken by another user
      const [existingUsers] = await pool.query(
        'SELECT * FROM users WHERE username = ? AND id != ?',
        [username, id]
      );
      if (existingUsers.length > 0) {
        return res.status(400).json({ message: 'Username already exists' });
      }
      updateFields.push('username = ?');
      updateValues.push(username);
    }

    if (full_name) {
      updateFields.push('full_name = ?');
      updateValues.push(full_name);
    }

    if (email !== undefined) {
      updateFields.push('email = ?');
      updateValues.push(email || null);
    }

    if (role) {
      if (role !== 'admin' && role !== 'staff') {
        return res.status(400).json({ message: 'Invalid role. Must be admin or staff' });
      }
      updateFields.push('role = ?');
      updateValues.push(role);
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateFields.push('password = ?');
      updateValues.push(hashedPassword);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    updateValues.push(id);

    await pool.query(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    // Get updated user
    const [updatedUser] = await pool.query(
      'SELECT id, username, full_name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    res.json({
      message: 'User updated successfully',
      user: updatedUser[0],
    });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete user (admin only)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting yourself
    if (req.user.id === parseInt(id)) {
      return res.status(400).json({ message: 'You cannot delete your own account' });
    }

    // Check if user exists
    const [users] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    await pool.query('DELETE FROM users WHERE id = ?', [id]);

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Delete user error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

