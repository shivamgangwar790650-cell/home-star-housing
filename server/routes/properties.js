const express = require('express');
const Property = require('../models/Property');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/properties
router.get('/', async (req, res) => {
  try {
    const { project, bhk, search, maxBudget } = req.query;
    const filter = {};
    if (project && project !== 'All') filter.project = project;
    if (bhk && bhk !== 'All') filter.bhk = { $regex: bhk, $options: 'i' };
    if (search) {
      filter.$or = [
        { unitRef: { $regex: search, $options: 'i' } },
        { project: { $regex: search, $options: 'i' } },
      ];
    }
    if (maxBudget) filter.totalPrice = { $lte: Number(maxBudget) };

    const properties = await Property.find(filter).sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/properties (Admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { project, location, unitRef, bhk, floor, areaSqFt, ratePerSqFt, status, imageUrl, notes } = req.body;
    const totalPrice = Number(areaSqFt) * Number(ratePerSqFt);
    const property = await Property.create({
      project, location, unitRef, bhk, floor,
      areaSqFt: Number(areaSqFt),
      ratePerSqFt: Number(ratePerSqFt),
      totalPrice,
      status: status || 'Available',
      imageUrl: imageUrl || '',
      notes: notes || '',
    });
    res.status(201).json(property);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/properties/:id (Admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.areaSqFt && data.ratePerSqFt) {
      data.totalPrice = Number(data.areaSqFt) * Number(data.ratePerSqFt);
    }
    const updated = await Property.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ message: 'Property not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/properties/:id (Admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
