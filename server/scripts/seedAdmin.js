require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../db/db');

async function seedAdmin() {
  try {
    await connectDB();

    const email = (process.env.ADMIN_EMAIL || 'admin@yougotravel.com').toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || 'Admin@123456';
    const name = 'YTC Super Admin';

    let admin = await Admin.findOne({ email }).select('+passwordHash');

    const passwordHash = await Admin.hashPassword(password);

    if (admin) {
      admin.name = name;
      admin.passwordHash = passwordHash;
      admin.role = 'admin';
      await admin.save();
      console.log(`✅ Existing Admin account updated: ${email}`);
    } else {
      admin = await Admin.create({
        name,
        email,
        passwordHash,
        role: 'admin',
      });
      console.log(`🎉 New Admin account seeded successfully: ${email}`);
    }

    console.log(`🔑 Login Email: ${email}`);
    console.log(`🔑 Login Password: ${password}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  }
}

seedAdmin();

