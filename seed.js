const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users.');

    // Create Admin
    const admin = new User({
      username: 'admin_user',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create Regular User
    const user = new User({
      username: 'regular_user',
      email: 'user@example.com',
      password: 'user123',
      role: 'user'
    });

    await admin.save();
    await user.save();

    console.log('✅ Mock users created successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
