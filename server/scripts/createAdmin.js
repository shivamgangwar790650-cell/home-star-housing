const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL || 'admin@homestarhousing.in';
  const password = process.env.ADMIN_PASSWORD || 'HomeStar@2026';

  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    existing.password = await bcrypt.hash(password, 10);
    await existing.save();
    console.log('Admin account updated:', email);
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      name: 'Home Star Admin',
      email,
      phone: '8178799197',
      password: hashedPassword,
      role: 'admin',
    });
    console.log('Admin account created:', email);
  }
  console.log('Password:', password);
  await mongoose.disconnect();
}

createAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
