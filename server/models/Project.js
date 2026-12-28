const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    location: { type: String, default: '' },
    developer: { type: String, default: '' },
    startingRate: { type: Number, default: 0 },
    areaRange: { type: String, default: '' },
    description: { type: String, default: '' },
    configurations: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    status: { type: String, default: 'Available' },
    brochureUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);