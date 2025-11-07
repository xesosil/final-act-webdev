import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/usersController.js';
import { verifyToken, requireAdmin } from '../controllers/authController.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(verifyToken);
router.use(requireAdmin);

// Get all users
router.get('/', getAllUsers);

// Get single user
router.get('/:id', getUserById);

// Create new user
router.post('/', createUser);

// Update user
router.put('/:id', updateUser);

// Delete user
router.delete('/:id', deleteUser);

export default router;

