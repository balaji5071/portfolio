// backend/models/Skill.js (Finalized)

const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true, trim: true },
    // You can add fields like 'level' or 'category' later if needed
}, { 
    timestamps: true,
    toJSON: { virtuals: true } 
});

// Create a virtual property 'id' that aliases the MongoDB unique identifier '_id'
SkillSchema.virtual('id').get(function() {
    return this._id.toHexString();
});

module.exports = mongoose.model('Skill', SkillSchema);