// backend/config/cloudinary.js

const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const dotenv = require('dotenv').config();

// Get your credentials from the .env file
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Multer storage using Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'balaji-portfolio', // Your main folder in Cloudinary
    allowed_formats: ['jpeg', 'png', 'jpg'], // Allow the requested formats
    transformation: [{ width: 500, height: 500, crop: 'limit' }], // Optional: optimize/resize image
  },
});

module.exports = { cloudinary, storage };