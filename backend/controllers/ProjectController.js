// backend/controllers/ProjectController.js

const Project = require('../models/Project');

// Utility to generate IDs (must match frontend's logic)
const generateId = () => 'id' + Math.random().toString(36).substring(2, 9);

// GET /api/v1/projects - Read All
exports.getAllProjects = async (req, res) => {
    try {
        // Sort by creation date or a custom order field
        const projects = await Project.find().sort({ createdAt: -1 }); 
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving projects.', error: error.message });
    }
};

// POST /api/v1/projects - Create
exports.createProject = async (req, res) => {
    const { title, description, link } = req.body;
    
    if (!title || !description || !link) {
        return res.status(400).json({ message: 'Missing required project fields.' });
    }

    try {
        const newProject = new Project({
            id: generateId(),
            title,
            description,
            link,
        });
        await newProject.save();
        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ message: 'Error creating project.', error: error.message });
    }
};

// PUT /api/v1/projects/:id - Update
exports.updateProject = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const updatedProject = await Project.findOneAndUpdate(
            { id }, 
            updates, 
            { new: true, runValidators: true }
        );

        if (!updatedProject) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(500).json({ message: 'Error updating project.', error: error.message });
    }
};

// DELETE /api/v1/projects/:id - Delete
exports.deleteProject = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedProject = await Project.findOneAndDelete({ id });

        if (!deletedProject) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.status(200).json({ message: 'Project deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting project.', error: error.message });
    }
};