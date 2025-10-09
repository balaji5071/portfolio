// backend/routes/ProjectRoutes.js

const express = require('express');
const router = express.Router();
const projectController = require('../controllers/ProjectController');
const auth = require('../middleware/auth');

// Everyone can view projects (Public)
router.get('/', projectController.getAllProjects);

// 🚨 Admin-only routes (protected later with middleware)
router.post('/', auth, projectController.createProject);
router.put('/:id', auth, projectController.updateProject);
router.delete('/:id', auth, projectController.deleteProject);

module.exports = router;