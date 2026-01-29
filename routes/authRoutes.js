const express = require('express');
const router = express.Router();
// Ek hi line mein dono functions import karein
const { registerUser, loginUser } = require('../controllers/authController');

// Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;