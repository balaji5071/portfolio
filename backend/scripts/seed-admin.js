require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI not set in backend/.env');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  const username = 'admin';
  const password = process.env.ADMIN_PASSWORD || 'Balaji@theAdmin1424#';
  const existing = await Admin.findOne({ username });
  if (existing) {
    console.log('Admin already exists');
    await mongoose.disconnect();
    return;
  }
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  const admin = new Admin({ username, passwordHash });
  await admin.save();
  console.log('Admin user created with username:', username);
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });
