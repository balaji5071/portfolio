const express = require('express');
const router = express.Router();
const adminController = require('../controllers/AdminAuthController');

// Register (seed) admin
router.post('/register', adminController.registerAdmin);
// Login
router.post('/login', adminController.login);

module.exports = router;
