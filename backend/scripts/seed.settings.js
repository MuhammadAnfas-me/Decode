require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Settings = require('../models/Settings');
const connectDB = require('../config/db');

const seedSettings = async () => {
  await connectDB();
  const settings = await Settings.getSingleton();
  console.log('✅ Settings document ready:', settings._id);
  process.exit(0);
};

seedSettings();
