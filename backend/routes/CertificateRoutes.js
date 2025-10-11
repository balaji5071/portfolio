// backend/routes/CertificateRoutes.js (FINALIZED for File Upload)

const express = require('express');
const router = express.Router();
const certController = require('../controllers/CertificateController');
const authMiddleware = require('../middleware/auth'); // Check your path
const upload = require('../middleware/upload'); // <--- NEW IMPORT

// ... (GET route remains public) ...
// GET /api/v1/certificates - public read
router.get('/', certController.getAllCertificates);

// --- Admin Only Access (Protected by your middleware) ---

// POST /api/certificates - Create
// 1. Authenticate user -> 2. Upload file (field name 'thumbnail') -> 3. Run controller
router.post('/', authMiddleware, upload.single('thumbnail'), certController.createCertificate); // <-- UPDATED

// DELETE /api/certificates/:id - Delete (No change, no file)
router.delete('/:id', authMiddleware, certController.deleteCertificate); 

// PUT /api/certificates/:id - Update (Optional file update)
// You might only update the image here if the frontend sends a new file.
router.put('/:id', authMiddleware, upload.single('thumbnail'), certController.updateCertificate); // <-- UPDATED

module.exports = router;