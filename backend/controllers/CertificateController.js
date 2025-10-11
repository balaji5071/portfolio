// backend/controllers/CertificateController.js

const Certificate = require('../models/Certificate');

// GET /api/v1/certificates - Read All
exports.getAllCertificates = async (req, res) => {
    try {
        const certificates = await Certificate.find().sort({ issueDate: -1 }); // Sort by newest first
        res.status(200).json(certificates);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving certificates.', error: error.message });
    }
};

// POST /api/v1/certificates - Create
exports.createCertificate = async (req, res) => {
    // support multipart/form-data upload via multer (req.file)
    const { title, issuingOrg, issueDate } = req.body;
    let thumbnailFromBody = req.body.thumbnail; // optional URL

    if (!title) {
        return res.status(400).json({ message: 'Title is required.' });
    }

    // If multer stored a file (Cloudinary), the uploaded file info is in req.file
    let thumbnailUrl = null;
    if (req.file) {
        // multer-storage-cloudinary typically sets the file path to req.file.path
        thumbnailUrl = req.file.path || req.file.secure_url || req.file.url || req.file.location || null;
    } else if (thumbnailFromBody) {
        thumbnailUrl = thumbnailFromBody;
    }

    // Require a thumbnail either by uploaded file or a URL in the body
    if (!thumbnailUrl) {
        return res.status(400).json({ message: 'A PNG or JPEG thumbnail image is required.' });
    }

    try {
    const newCertificate = new Certificate({ title, issuingOrg, issueDate, thumbnail: thumbnailUrl });
        await newCertificate.save();
        res.status(201).json(newCertificate);
    } catch (error) {
        res.status(500).json({ message: 'Error creating certificate.', error: error.message });
    }
};

// DELETE /api/v1/certificates/:id - Delete
exports.deleteCertificate = async (req, res) => {
    const { id } = req.params; // Mongoose _id sent from frontend

    try {
        const deletedCert = await Certificate.findOneAndDelete({ _id: id });
        if (!deletedCert) {
            return res.status(404).json({ message: 'Certificate not found.' });
        }
        res.status(200).json({ message: 'Certificate deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting certificate.', error: error.message });
    }
};

// PUT /api/v1/certificates/:id - Update (for editing)
exports.updateCertificate = async (req, res) => {
    const { id } = req.params;
    try {
        // if a file was uploaded, set thumbnail URL from req.file
        if (req.file) {
            req.body.thumbnail = req.file.path || req.file.secure_url || req.file.url || req.file.location || req.body.thumbnail;
        }

        const updatedCert = await Certificate.findOneAndUpdate(
            { _id: id },
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedCert) {
            return res.status(404).json({ message: 'Certificate not found.' });
        }
        res.status(200).json(updatedCert);
    } catch (error) {
        res.status(500).json({ message: 'Error updating certificate.', error: error.message });
    }
};