require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');

const projects = [
  {
    name: 'Amrapali Verona Heights',
    location: 'Plot No. GH 02, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire Leisure Valley',
    areaRange: '975 - 2,135 sq.ft.',
    description: '25-acre high-rise residential township in Techzone IV, Greater Noida West. Supreme Court monitored housing project executed through NBCC (India) Limited.',
    configurations: [
      '2 BHK + 2 T (975 sq.ft.)',
      '2 BHK + 2 T (1,000 sq.ft.)',
      '2 BHK + 2 T + Study (1,065 sq.ft.)',
      '2 BHK + 2 T + Study (1,100 sq.ft.)',
      '3 BHK + 2 T (1,220 sq.ft.)',
      '3 BHK + 2 T (1,300 sq.ft.)',
      '3 BHK + 3 T (1,450 sq.ft.)',
      '3 BHK + 3 T (1,655 sq.ft.)',
      '4 BHK + 5 T + Servant (2,135 sq.ft.)'
    ],
    amenities: ['Clubhouse', 'Gymnasium', 'Infinity Pool', 'Restaurant', 'Badminton Court', 'Lawn Tennis Court', 'Basketball Court', 'Volleyball Court', 'Cricket Pitch', 'Golf Course', 'Skating Rink', 'Meditation Centre', 'Kids Play Area', 'Landscaped Garden', 'Aerobics Room', 'Power Backup', 'Fully Secured Gated Community'],
    status: 'Available'
  },
  {
    name: 'Amrapali Leisure Valley',
    location: 'Plot No. GH 02, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire Leisure Valley',
    areaRange: '975 - 2,135 sq.ft.',
    description: 'Part of the 25-acre Leisure Valley Verona Heights township executed through NBCC (India) Limited.',
    configurations: [
      '2 BHK + 2 T (975 sq.ft.)',
      '2 BHK + 2 T (1,000 sq.ft.)',
      '2 BHK + 2 T + Study (1,065 sq.ft.)',
      '2 BHK + 2 T + Study (1,100 sq.ft.)',
      '3 BHK + 2 T (1,220 sq.ft.)',
      '3 BHK + 2 T (1,300 sq.ft.)',
      '3 BHK + 3 T (1,450 sq.ft.)',
      '3 BHK + 3 T (1,655 sq.ft.)',
      '4 BHK + 5 T + Servant (2,135 sq.ft.)'
    ],
    amenities: ['Clubhouse', 'Gymnasium', 'Infinity Pool', 'Restaurant', 'Badminton Court', 'Lawn Tennis Court', 'Basketball Court', 'Volleyball Court', 'Cricket Pitch', 'Golf Course', 'Skating Rink', 'Meditation Centre', 'Kids Play Area', 'Landscaped Garden', 'Power Backup', 'Gated Community'],
    status: 'Available'
  },
  {
    name: 'Kingswood',
    location: 'Greater Noida West (Next to Amrapali Golf Homes)',
    developer: 'Amrapali Group',
    areaRange: '835 - 1,595 sq.ft.',
    description: '2, 3 & 4 bedroom luxury apartments adjacent to Amrapali Golf Homes on 130m wide road with club house, swimming pool, and landscaped lawns.',
    configurations: [
      '2 BHK + 2 T (835 sq.ft.)',
      '2 BHK + 2 T + Study (945 sq.ft.)',
      '3 BHK + 2 T (1,115 sq.ft.)',
      '3 BHK + 2 T Option-1 (1,115 sq.ft.)',
      '3 BHK + 2 T (1,425 sq.ft.)',
      '3 BHK + 2 T Option-1 (1,425 sq.ft.)',
      '3 BHK + 3 T (1,595 sq.ft.)'
    ],
    amenities: ['Club House', 'Swimming Pool', 'Amphitheatre', 'Jogging Track', 'Lawn', 'Basketball Court', 'Tennis Court', 'Sit-Out Pavilion', 'Kids Zone', 'Water Body'],
    status: 'Available'
  },
  {
    name: 'Dream Valley 2',
    location: 'Plot No. GH-09, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire',
    areaRange: '585 - 1,715 sq.ft.',
    description: '50-acre ultra-modern residential township in Techzone IV, Greater Noida West. Supreme Court monitored project executed through NBCC (India) Limited.',
    configurations: [
      '1 BHK (585 sq.ft.)',
      '2 BHK + 2 T (805 sq.ft.)',
      '2 BHK + 2 T + Study (920 sq.ft.)',
      '3 BHK + 2 T (1,045 sq.ft.)',
      '2 BHK + 2 T (1,115 sq.ft.)',
      '2 BHK + 2 T + Study (1,215 sq.ft.)',
      '3 BHK + 2 T (1,360 sq.ft.)',
      '3 BHK + 3 T (1,530 sq.ft.)',
      '3 BHK + 3 T + Servant (1,715 sq.ft.)'
    ],
    amenities: ['Swimming Pool', 'Nursing Home', 'Jogging Track', 'Tennis Court', 'Water Bodies', 'Clubhouse & Gym', 'Amphitheatre', 'Meditation Centre', 'Kids Zone', 'Schools', 'Basketball Court', 'Kindergarten', 'Leisure Area', 'Fully Secured Gated Community'],
    status: 'Available'
  },
  {
    name: 'Centurian Terrace Garden',
    location: 'Plot No. GH-05, Techzone IV, Greater Noida West',
    developer: 'Amrapali Group',
    areaRange: '885 - 2,070 sq.ft.',
    description: 'Terrace Homes at Amrapali Centurian Park featuring double-height private terrace gardens, palm plaza, and club house.',
    configurations: [
      '2 BHK + 2 T + Terrace (885 sq.ft.)',
      '2 BHK + 2 T + Study + Terrace (990 sq.ft.)',
      '3 BHK + 2 T Small + Terrace (1,180 sq.ft.)',
      '3 BHK + 2 T + Terrace (1,400 sq.ft.)',
      '3 BHK + 3 T + Terrace (1,600 sq.ft.)',
      '3 BHK + 4 T + Servant + Terrace (1,700 sq.ft.)',
      '4 BHK + 4 T + Servant + Terrace (2,070 sq.ft.)'
    ],
    amenities: ['Palm Plaza', 'Jogging Track', 'Lawn', 'Water Tunnel with Jets', 'Yoga / Meditation Area', 'Skating Rink', 'Basketball Court', 'Lawn Tennis', "Children's Play Area", 'Club House', 'Pool', 'Outdoor Gathering Area', 'Cricket Net'],
    status: 'Available'
  },
  {
    name: 'Centurian O2 Valley',
    location: 'Plot No. GH-09, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire',
    areaRange: '885 - 1,185 sq.ft.',
    description: '5-acre high-rise residential township with landscaped greens and private terrace gardens. Supreme Court monitored project executed through NBCC (India) Limited.',
    configurations: [
      '2 BHK + 2 T (885 sq.ft.)',
      '2 BHK + 2 T + Study (990 sq.ft.)',
      '3 BHK + 2 T (1,185 sq.ft.)'
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Indoor Activities & Sports', 'Private Terrace Gardens', 'Landscaped Greens'],
    status: 'Available'
  },
  {
    name: 'Centurian Tropical Garden',
    location: 'Plot No. GH 05, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire',
    areaRange: '885 - 1,185 sq.ft.',
    description: '70-acre township offering three-sided open corner residences with double-height terrace gardens. Supreme Court monitored project executed through NBCC (India) Limited.',
    configurations: [
      '2 BHK + 2 T (885 sq.ft.)',
      '2 BHK + 2 T + Study (900 / 990 sq.ft.)',
      '3 BHK + 2 T (1,185 sq.ft.)'
    ],
    amenities: ['Clubhouse', 'Lawn Tennis Court', 'Gymnasium', 'Badminton Court', 'Restaurant', 'Cycling Track', 'Basketball Court', 'Swimming Pool', 'Landscaped Garden', 'Meditation Centre'],
    status: 'Available'
  },
  {
    name: 'Amrapali Leisure Park',
    location: 'GH-01, Tech Zone IV, Greater Noida West',
    developer: 'Amrapali Group',
    areaRange: '845 - 1,730 sq.ft.',
    description: 'Spacious 2 & 3 BHK residences in Tech Zone IV on 45m wide road featuring main pool, kids pool, skating rink, and amphitheatre.',
    configurations: [
      '2 BHK + 2 T (845 sq.ft.)',
      '2 BHK + 2 T + Study (955 sq.ft.)',
      '2 BHK + 2 T (1,125 sq.ft.)',
      '3 BHK + 2 T (1,145 sq.ft.)',
      '2 BHK + 2 T + Study (1,225 sq.ft.)',
      '3 BHK + 2 T (1,450 sq.ft.)',
      '3 BHK + 3 T + Servant Type-1 (1,730 sq.ft.)',
      '3 BHK + 3 T + Servant Type-2 (1,730 sq.ft.)'
    ],
    amenities: ['Basketball Court', "Children's Play Area", 'Water Fountain', 'Main Pool', 'Kids Pool', 'Club', 'Party Lawn', 'Skating Rink', 'Amphitheatre'],
    status: 'Available'
  },
  {
    name: 'Amrapali River View',
    location: 'GH-01, Tech Zone IV, Greater Noida West (Towers D1-D7)',
    developer: 'Amrapali Group',
    areaRange: '845 - 1,145 sq.ft.',
    description: '2 & 3 BHK apartments within Amrapali Leisure Park along 45m wide road and 60m Ghaziabad-Greater Noida mini highway.',
    configurations: [
      '2 BHK + 2 T (845 sq.ft.)',
      '2 BHK + 2 T + Study (955 sq.ft.)',
      '3 BHK + 2 T (1,145 sq.ft.)'
    ],
    amenities: ['Basketball Court', "Children's Play Area", 'Water Fountain', 'Main Pool', 'Kids Pool', 'Club', 'Party Lawn', 'Skating Rink', 'Amphitheatre'],
    status: 'Available'
  },
  {
    name: 'Amrapali Golf Homes',
    location: 'Greater Noida West (130m Wide Road)',
    developer: 'Amrapali Group',
    areaRange: '835 - 1,595 sq.ft.',
    description: 'Golf-facing residential township with 9-hole golf course, golf club, swimming pool, tennis & basketball courts, and senior secondary school.',
    configurations: [
      '2 BHK + 2 T (835 sq.ft.)',
      '2 BHK + 2 T + Study (945 sq.ft.)',
      '2 BHK + 2 T (1,100 sq.ft.)',
      '3 BHK + 2 T (1,115 sq.ft.)',
      '2 BHK + 2 T + Study (1,200 sq.ft.)',
      '3 BHK + 2 T (1,425 sq.ft.)',
      '3 BHK + 3 T (1,595 sq.ft.)'
    ],
    amenities: ['9 Hole Golf Course', 'Golf Club', 'Swimming Pool', 'Amphitheater', 'Jogging Track', 'Lawn', 'Basketball Court', 'Tennis Court', 'Sit-Out Pavilion', 'Kids Zone', 'Water Body', 'Senior Secondary School', 'Dispensary'],
    status: 'Available'
  },
  {
    name: 'Adarsh Yojna',
    location: 'Plot No. GH 01 A, Techzone IV, Greater Noida West',
    developer: 'NBCC (India) Limited / Aspire',
    areaRange: '975 - 1,300 sq.ft.',
    description: '4.4-acre high-rise residential township in Techzone IV, Greater Noida West. Supreme Court monitored housing project executed through NBCC (India) Limited.',
    configurations: [
      '2 BHK + 2 T (975 sq.ft.)',
      '2 BHK + 2 T (1,000 sq.ft.)',
      '2 BHK + 2 T + Study (1,100 sq.ft.)',
      '3 BHK + 2 T (1,220 sq.ft.)',
      '3 BHK + 2 T (1,300 sq.ft.)'
    ],
    amenities: ['Clubhouse', 'Gymnasium', 'Cafeteria', 'Badminton Court', 'Lawn Tennis Court', 'Basketball Court', 'Cycling Track', 'Swimming Pool', 'Cricket Pitch', 'Kids Play Area', 'Indoor Games Room', 'Landscaped Garden'],
    status: 'Available'
  },
  {
    name: 'Centurian Low Rise',
    location: 'Plot No. GH-05, Techzone IV, Greater Noida West',
    developer: 'Amrapali Group / NBCC',
    areaRange: '1,055 - 1,675 sq.ft.',
    description: 'G+4 low-rise residences at Amrapali Centurian Park featuring palm plaza, jogging track, club house, pool, and landscaped lawns.',
    configurations: [
      '2 BHK + 2 T + Store G+4 (1,055 sq.ft.)',
      '3 BHK + 3 T + Store G+4 (1,535 sq.ft.)',
      '3 BHK + 4 T + Servant G+4 (1,675 sq.ft.)'
    ],
    amenities: ['Palm Plaza', 'Jogging Track', 'Lawn', 'Water Tunnel with Jets', 'Yoga / Meditation Area', 'Skating Rink', 'Basketball Court', 'Lawn Tennis', "Children's Play Area", 'Club House', 'Pool', 'Outdoor Gathering Area', 'Cricket Net'],
    status: 'Available'
  }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  for (const proj of projects) {
    await Project.findOneAndUpdate(
      { name: proj.name },
      { $set: proj },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
  }

  const all = await Project.find({}, 'name').lean();
  console.log('Done! Total projects in DB:', all.length);
  console.log(all.map(p => p.name));
  await mongoose.disconnect();
})().catch(e => {
  console.error('Error:', e.message);
  process.exit(1);
});