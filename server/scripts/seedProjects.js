require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');

const projects = [
  'Amrapali Sapphire',
  'Amrapali Eden Park',
  'Amrapali Princely Estate',
  'Amrapali Silicon City',
  'Amrapali Crystal Homes',
  'Amrapali Titanium',
  'Amrapali Platinum',
  'Amrapali Zodiac',
  'Amrapali Heartbeat City',
  'Amrapali Kingswood',
  'Amrapali Leisure Park',
  'Amrapali La Residentia',
  'Amrapali Verona Heights',
  'Amrapali Tropical Garden',
  'Amrapali Dream Valley',
  'Amrapali Golf Homes',
  'Amrapali Terrace Homes',
  'Amrapali Centurian Park',
  'Amrapali O2 Valley',
  'Amrapali River View',
  'Amrapali Enchante',
  'Amrapali Courtyard',
  'Amrapali Adarsh Awas Yojana',
  'Amrapali Ivory Heights',
  'Amrapali Jaura Heights',
  'Amrapali Grand',
  'Amrapali Village',
  'Amrapali Exotica',
  'Amrapali Green',
  'Amrapali Awadh',
  'Amrapali Cosmos',
  'Amrapali Vananchal City',
  'Amrapali Tech Park',
];

async function seedProjects() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  for (const name of projects) {
    await Project.updateOne(
      { name },
      { $setOnInsert: { name } },
      { upsert: true }
    );
  }

  const total = await Project.countDocuments();
  console.log(`Done! Total projects in DB: ${total}`);
  await mongoose.disconnect();
}

seedProjects().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});