const express = require('express');
const { getAllUsers, toggleBlockUser, deleteUser } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// GET all users — Admin only
router.get('/users', protect, adminOnly, getAllUsers);

// Block/unblock user
router.put('/users/:userId/block', protect, adminOnly, toggleBlockUser);

// Delete user
router.delete('/users/:userId', protect, adminOnly, deleteUser);

module.exports = router;
