const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registerAdmin = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  try {
    const existing = await Admin.findOne({ username });
    if (existing) return res.status(200).json({ message: 'admin already exists' });
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const admin = new Admin({ username, passwordHash });
    await admin.save();
    res.status(201).json({ message: 'admin created' });
  } catch (err) {
    res.status(500).json({ message: 'error creating admin', error: err.message });
  }
}

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: 'invalid credentials' });
    const ok = await admin.verifyPassword(password);
    if (!ok) return res.status(401).json({ message: 'invalid credentials' });
    const payload = { sub: admin._id, username: admin.username };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'error logging in', error: err.message });
  }
}
