const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// @route   PUT /api/users/:id/role
// @desc    Update user role (admin only, or self-upgrade if no admin exists)
// @access  Private
router.put(
  '/:id/role',
  protect,
  [
    body('role').isIn(['admin', 'customer']).withMessage('Invalid role'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { role } = req.body;
      const userId = req.params.id;
      const currentUser = req.user;

      // Check if user is trying to update themselves
      const isSelfUpdate = currentUser._id.toString() === userId;

      // Check if there are any existing admins
      const adminCount = await User.countDocuments({ role: 'admin' });

      // Allow self-upgrade to admin only if no admin exists (for initial setup)
      // Otherwise, require admin role
      if (!isSelfUpdate || adminCount > 0) {
        if (currentUser.role !== 'admin') {
          return res.status(403).json({ 
            message: 'Access denied. Only admins can change user roles, or you can upgrade yourself if no admin exists yet.' 
          });
        }
      }

      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      user.role = role;
      await user.save();

      res.json({
        message: 'User role updated successfully',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// @route   GET /api/users/me
// @desc    Get current user with full details
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

