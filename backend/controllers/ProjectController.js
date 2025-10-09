// backend/controllers/ProjectController.js

const Project = require('../models/Project');

// GET /api/v1/projects - Read All
exports.getAllProjects = async (req, res) => {
    try {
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
            // Mongoose automatically handles _id
            title,
            description,
            link,
        });

        await newProject.save(); 
        res.status(201).json(newProject);
    } catch (error) {
        console.error("❌ Mongoose Project Save Error:", error.message); 
        res.status(500).json({ 
            message: 'Error creating project.', 
            error: error.message 
        });
    }
};

// PUT /api/v1/projects/:id - Update
exports.updateProject = async (req, res) => {
    // The frontend sends the project's _id as the parameter 'id'
    const { id } = req.params; 
    const updates = req.body;

    try {
        const updatedProject = await Project.findOneAndUpdate(
            { _id: id }, // 🚨 Target the MongoDB primary key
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
        const deletedProject = await Project.findOneAndDelete({ _id: id }); // 🚨 Target the MongoDB primary key

        if (!deletedProject) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.status(200).json({ message: 'Project deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting project.', error: error.message });
    }
};