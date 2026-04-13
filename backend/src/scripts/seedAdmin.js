require('dotenv').config({ path: '../../.env' });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (existing) {
    console.log('Admin already exists — skipping seed');
    process.exit(0);
  }

  await Admin.create({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    name: 'James Anderson',
    role: 'admin',
  });

  console.log(`Admin created: ${process.env.ADMIN_EMAIL}`);
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
