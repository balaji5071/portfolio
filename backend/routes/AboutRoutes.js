const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/AboutController');
const auth = require('../middleware/auth');

// Public GET
router.get('/', aboutController.getAbout);
// Protected update
router.put('/', auth, aboutController.updateAbout);

module.exports = router;
