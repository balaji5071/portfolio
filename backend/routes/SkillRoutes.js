// backend/routes/SkillRoutes.js

const express = require('express');
const router = express.Router();
const skillController = require('../controllers/SkillController');
const auth = require('../middleware/auth');

router.get('/', skillController.getAllSkills);
router.post('/', auth, skillController.createSkill);
router.delete('/:id', auth, skillController.deleteSkill);
router.put('/:id', auth, skillController.updateSkill); // Include PUT for future editing

module.exports = router;