// backend/routes/SkillRoutes.js

const express = require('express');
const router = express.Router();
const skillController = require('../controllers/SkillController');

router.get('/', skillController.getAllSkills);
router.post('/', skillController.createSkill);
router.delete('/:id', skillController.deleteSkill);
router.put('/:id', skillController.updateSkill); // Include PUT for future editing

module.exports = router;