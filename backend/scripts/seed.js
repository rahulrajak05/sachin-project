require('dotenv').config();
const mongoose = require('mongoose');
const { User } = require('../src/models/User');

async function seedDatabase() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.error('MONGODB_URI not set');
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    console.log('Cleared existing users');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      username: 'admin',
      password: 'admin123456',
      role: 'admin',
      status: 'active',
      createdBy: null,
      updatedBy: null,
    });

    const manager = await User.create({
      name: 'Manager User',
      email: 'manager@example.com',
      username: 'manager',
      password: 'manager123456',
      role: 'manager',
      status: 'active',
      createdBy: admin._id,
      updatedBy: admin._id,
    });

    const user1 = await User.create({
      name: 'Regular User 1',
      email: 'user1@example.com',
      username: 'user1',
      password: 'user123456',
      role: 'user',
      status: 'active',
      createdBy: admin._id,
      updatedBy: admin._id,
    });

    const user2 = await User.create({
      name: 'Regular User 2',
      email: 'user2@example.com',
      username: 'user2',
      password: 'user123456',
      role: 'user',
      status: 'active',
      createdBy: admin._id,
      updatedBy: admin._id,
    });

    console.log('Seeded users:');
    console.log(`  Admin: admin / admin123456 (${admin._id})`);
    console.log(`  Manager: manager / manager123456 (${manager._id})`);
    console.log(`  User1: user1 / user123456 (${user1._id})`);
    console.log(`  User2: user2 / user123456 (${user2._id})`);

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seedDatabase();
