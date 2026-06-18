require('dotenv').config();
const mongoose = require('mongoose');
const Task = require('./models/Task');

const dummyUserId = new mongoose.Types.ObjectId(); // Temporary user ID for seeding

const sampleTasks = [
  {
    title: 'Deploy test server',
    description: 'Set up an Express server and link it to MongoDB',
    status: 'completed',
    priority: 'high',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    createdBy: dummyUserId
  },
  {
    title: 'Design User Schema',
    description: 'Create models for users and tasks with validation rules',
    status: 'completed',
    priority: 'medium',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    createdBy: dummyUserId
  },
  {
    title: 'Configure JWT Authentication',
    description: 'Secure routes using jsonwebtoken and bcryptjs',
    status: 'pending',
    priority: 'high',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    createdBy: dummyUserId
  },
  {
    title: 'Write Seeding Script',
    description: 'Create a database seeder script to populate initial tasks',
    status: 'completed',
    priority: 'low',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    createdBy: dummyUserId
  },
  {
    title: 'Implement Centralized Error Handler',
    description: 'Add global express middleware for API error handling',
    status: 'pending',
    priority: 'medium',
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    createdBy: dummyUserId
  }
];

const seedDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI environment variable is not defined in .env');
    }
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected. Clearing existing tasks...');
    await Task.deleteMany({});
    console.log('Inserting 5 sample tasks...');
    await Task.insertMany(sampleTasks);
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error during seeding:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  }
};

seedDB();
