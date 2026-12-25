const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    project: { type: String, required: true, trim: true },
    location: { type: String, default: 'Greater Noida West' },
    unitRef: { type: String, required: true, trim: true },
    bhk: { type: String, required: true, trim: true },
    floor: { type: String, required: true, trim: true },
    areaSqFt: { type: Number, required: true },
    ratePerSqFt: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['Available', 'Sold', 'Hold'], default: 'Available' },
    transferCharges: { type: String, enum: ['Yes', 'No'], default: 'No' },
    imageUrl: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Property', propertySchema);
