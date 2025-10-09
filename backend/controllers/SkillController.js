// backend/controllers/SkillController.js

const Skill = require('../models/Skill');

// GET /api/v1/skills - Read All
exports.getAllSkills = async (req, res) => {
    try {
        const skills = await Skill.find().sort({ name: 1 }); // Sort alphabetically
        res.status(200).json(skills);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving skills.', error: error.message });
    }
};

// POST /api/v1/skills - Create
exports.createSkill = async (req, res) => {
    const { name } = req.body;
    
    if (!name) {
        return res.status(400).json({ message: 'Skill name is required.' });
    }

    try {
        const newSkill = new Skill({ name });
        await newSkill.save();
        res.status(201).json(newSkill);
    } catch (error) {
        if (error.code === 11000) { // Duplicate key error (name must be unique)
            return res.status(409).json({ message: 'Skill already exists.' });
        }
        res.status(500).json({ message: 'Error creating skill.', error: error.message });
    }
};

// DELETE /api/v1/skills/:id - Delete
exports.deleteSkill = async (req, res) => {
    const { id } = req.params; // This is the Mongoose _id sent from the frontend

    try {
        const deletedSkill = await Skill.findOneAndDelete({ _id: id }); // 🚨 Use _id
        if (!deletedSkill) {
            return res.status(404).json({ message: 'Skill not found.' });
        }
        res.status(200).json({ message: 'Skill deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting skill.', error: error.message });
    }
};

// PUT /api/v1/skills/:id - Update (Useful for editing the name)
exports.updateSkill = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const updatedSkill = await Skill.findOneAndUpdate(
            { _id: id }, // 🚨 Use _id
            updates, 
            { new: true, runValidators: true }
        );
        if (!updatedSkill) {
            return res.status(404).json({ message: 'Skill not found.' });
        }
        res.status(200).json(updatedSkill);
    } catch (error) {
        res.status(500).json({ message: 'Error updating skill.', error: error.message });
    }
};