const bcrypt = require('bcryptjs');
const { sequelize } = require('./config/db');
const User = require('./models/User');

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // Create Initial Admin User
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'System Administrator Super',
      email: 'admin@storerating.com',
      password: hashedPassword,
      address: 'Admin Headquarters',
      role: 'System Administrator'
    });

    console.log('Seed completed successfully. Admin created!');
    console.log('Login Email: admin@storerating.com');
    console.log('Login Password: Admin@123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
