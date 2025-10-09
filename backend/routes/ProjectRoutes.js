// backend/routes/ProjectRoutes.js

const express = require('express');
const router = express.Router();
const projectController = require('../controllers/ProjectController');

// Everyone can view projects (Public)
router.get('/', projectController.getAllProjects);

// 🚨 Admin-only routes (protected later with middleware)
router.post('/', projectController.createProject);
router.put('/:id', projectController.updateProject);
router.delete('/:id', projectController.deleteProject);

module.exports = router;