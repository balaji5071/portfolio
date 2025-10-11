// backend/middleware/upload.js (or backend/config/middleware/upload.js)

const multer = require('multer');
const { storage } = require('../config/cloudinary'); // Import the storage from step B

// Create the upload middleware instance
const upload = multer({ storage: storage });

module.exports = upload;