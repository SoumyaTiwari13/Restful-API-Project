import express from 'express';
const router = express.Router();
import * as userController from '../controllers/userController.js';
import validateUser from '../middleware/validateUser.js';

// GET all users
router.get('/users', userController.getAllUsers);

// GET single user
router.get('/users/:id', userController.getUserById);

// POST new user
router.post('/user', validateUser, userController.createUser);

// PUT update user
router.put('/user/:id', validateUser, userController.updateUser);

// DELETE user
router.delete('/user/:id', userController.deleteUser);

export default router;