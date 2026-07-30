require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

const seedAdmin = async () => {
  await connectDB();

  const existingAdmin = await Admin.findOne({ username: 'decode_admin' });
  if (existingAdmin) {
    console.log('⚠️  Admin already exists. Skipping seed.');
    process.exit(0);
  }

  await Admin.create({
    username: 'decode_admin',
    email: 'admin@decodeevents.com',
    password: 'Decode@Admin2026',
    displayName: 'Decode Admin',
    role: 'superadmin',
  });

  console.log('✅ Admin account created successfully');
  console.log('   Username: decode_admin');
  console.log('   Password: Decode@Admin2026');
  process.exit(0);
};

seedAdmin();
