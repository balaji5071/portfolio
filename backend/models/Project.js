// backend/models/Project.js (Recommended Final Version)

const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    link: { type: String, required: true },
}, { 
    timestamps: true,
    // Add the toJSON option here
    toJSON: { virtuals: true } 
});

// 🚨 Add Virtual Property: Creates a property 'id' that holds the value of '_id'
ProjectSchema.virtual('id').get(function() {
    // Converts the MongoDB ObjectId to a standard string
    return this._id.toHexString();
});

module.exports = mongoose.model('Project', ProjectSchema);