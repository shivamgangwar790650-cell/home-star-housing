require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');

const projects = [
  { name: 'Amrapali Verona Heights', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Adarsh Yojna', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Dream Valley 2', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Amrapali Golf Homes', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Kingswood', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Centurian Terrace Garden', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Centurian Property Garden', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Centurian Tropical Garden', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Centurian Low Rise', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Centurian O2 Valley', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Amrapali Leisure Valley', location: 'Greater Noida West', startingRate: 6500 },
  { name: 'Amrapali River View', location: 'Greater Noida West', startingRate: 6500 },
];

async function seedProjects() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  // Remove all existing projects
  await Project.deleteMany({});

  // Insert only the 12 selected projects
  await Project.insertMany(projects);

  const total = await Project.countDocuments();
  console.log(`Done! Total projects in DB: ${total}`);
  console.log(projects.map((p) => p.name));
  await mongoose.disconnect();
}

seedProjects().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});