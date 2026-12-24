require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');

const projects = [
  'Amrapali Verona Heights',
  'Adarsh Yojna',
  'Dream Valley 2',
  'Amrapali Golf Homes',
  'Kingswood',
  'Centurian Terrace Garden',
  'Centurian Property Garden',
  'Centurian Tropical Garden',
  'Centurian Low Rise',
  'Centurian O2 Valley',
  'Amrapali Leisure Valley',
  'Amrapali River View',
];

async function seedProjects() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  // Remove all existing projects
  await Project.deleteMany({});

  // Insert only the 12 selected projects
  await Project.insertMany(projects.map((name) => ({ name })));

  const total = await Project.countDocuments();
  console.log(`Done! Total projects in DB: ${total}`);
  console.log(projects);
  await mongoose.disconnect();
}

seedProjects().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});