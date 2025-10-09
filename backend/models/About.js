const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  title: { type: String, default: '' },
  about: { type: String, default: '' },
  contact: {
    email: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' }
  }
}, { timestamps: true });

module.exports = mongoose.model('About', AboutSchema);
