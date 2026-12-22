const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('../models/Project');
const Property = require('../models/Property');

const projects = [
  { name: 'Amrapali Adarsh Awas Yojna', location: 'Greater Noida West', startingRate: 6500, brochureUrl: '', floorPlanUrl: '', imageUrl: '' },
  { name: 'Amrapali Dream Valley 2', location: 'Greater Noida West', startingRate: 6950, brochureUrl: '', floorPlanUrl: '', imageUrl: '' },
  { name: 'Amrapali Verona Heights', location: 'Greater Noida West', startingRate: 6950, brochureUrl: '', floorPlanUrl: '', imageUrl: '' },
  { name: 'Centurian Park, Terrace Homes', location: 'Greater Noida West', startingRate: 7500, brochureUrl: '', floorPlanUrl: '', imageUrl: '' },
];

const properties = [
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'B1-1505', bhk: '3BHK-2T', floor: '15', areaSqFt: 1220, ratePerSqFt: 6800 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'D-1406', bhk: '2BHK', floor: '14', areaSqFt: 1000, ratePerSqFt: 7500 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'E-1006', bhk: '3BHK', floor: '10', areaSqFt: 1300, ratePerSqFt: 7400 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'E1-1907', bhk: '2BHK', floor: '19', areaSqFt: 975, ratePerSqFt: 6500 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'E1-2705', bhk: '2BHK', floor: '27', areaSqFt: 1000, ratePerSqFt: 6500 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'H1-1904', bhk: '2BHK', floor: '19', areaSqFt: 1000, ratePerSqFt: 7600 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'H1-2106', bhk: '2BHK-ST', floor: '21', areaSqFt: 1100, ratePerSqFt: 6500 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'K-2904', bhk: '3BHK-2T', floor: '29', areaSqFt: 1300, ratePerSqFt: 7900 },
  { project: 'Amrapali Adarsh Awas Yojna', unitRef: 'S-G04', bhk: '3BHK-2T', floor: 'G', areaSqFt: 1300, ratePerSqFt: 7900 },
  { project: 'Amrapali Dream Valley 2', unitRef: 'DV2-A-804', bhk: '2BHK', floor: '8', areaSqFt: 805, ratePerSqFt: 7000 },
  { project: 'Amrapali Dream Valley 2', unitRef: 'DV2-C-1202', bhk: '3BHK', floor: '12', areaSqFt: 1115, ratePerSqFt: 6950 },
  { project: 'Amrapali Dream Valley 2', unitRef: 'DV2-E-1501', bhk: '3BHK-ST', floor: '15', areaSqFt: 1450, ratePerSqFt: 7100 },
  { project: 'Amrapali Verona Heights', unitRef: 'VH-T3-902', bhk: '2BHK', floor: '9', areaSqFt: 975, ratePerSqFt: 6950 },
  { project: 'Amrapali Verona Heights', unitRef: 'VH-T6-1405', bhk: '3BHK', floor: '14', areaSqFt: 1300, ratePerSqFt: 7200 },
  { project: 'Amrapali Verona Heights', unitRef: 'VH-T2-604', bhk: '4BHK', floor: '6', areaSqFt: 1750, ratePerSqFt: 7350 },
  { project: 'Centurian Park, Terrace Homes', unitRef: 'CP-TH-401', bhk: '3BHK', floor: '4', areaSqFt: 1550, ratePerSqFt: 7500 },
].map((p) => ({
  ...p,
  location: 'Greater Noida West',
  totalPrice: p.areaSqFt * p.ratePerSqFt,
  status: 'Available',
}));

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  await Property.deleteMany({});
  await Property.insertMany(properties);
  console.log(`Seeded ${projects.length} projects and ${properties.length} properties!`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
