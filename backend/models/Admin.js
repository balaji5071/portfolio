const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

AdminSchema.methods.verifyPassword = async function(password) {
  return bcrypt.compare(password, this.passwordHash);
}

module.exports = mongoose.model('Admin', AdminSchema);
