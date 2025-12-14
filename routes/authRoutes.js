const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const allowRoles = require('../middleware/roleMiddleware');

// public
router.post('/register', register);
router.post('/login', login);

// user
router.get('/profile', auth, (req, res) => {
  res.json({
    success: true,
    message: 'User profile',
    userId: req.userId,
    role: req.role
  });
});

// admin only
router.get(
  '/admin/dashboard',
  auth,
  allowRoles('admin'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Welcome Admin'
    });
  }
);

module.exports = router;
