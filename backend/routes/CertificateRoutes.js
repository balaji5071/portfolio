// backend/routes/CertificateRoutes.js

const express = require('express');
const router = express.Router();
const certController = require('../controllers/CertificateController');

router.get('/', certController.getAllCertificates);
router.post('/', certController.createCertificate);
router.delete('/:id', certController.deleteCertificate);
router.put('/:id', certController.updateCertificate);

module.exports = router;