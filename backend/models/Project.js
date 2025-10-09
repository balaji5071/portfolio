// backend/models/Project.js
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true }, 
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    link: { type: String, required: true },
}, { 
    timestamps: true,
    _id: false 
});

module.exports = mongoose.model('Project', ProjectSchema);