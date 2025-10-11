// backend/models/Certificate.js

const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    issuingOrg: { type: String, required: true },
    issueDate: { type: Date }, // Store the date the certificate was earned
   // URL to verify the certificate
    // Optional thumbnail image to show on the public page
    thumbnail: { type: String, default: '' }
}, { 
    timestamps: true,
    toJSON: { virtuals: true }
});

// Virtual property for frontend use
CertificateSchema.virtual('id').get(function() {
    return this._id.toHexString();
});

module.exports = mongoose.model('Certificate', CertificateSchema);