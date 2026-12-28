const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// GET /api/reviews - fetch latest reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 }).limit(30).lean();
    res.json(reviews);
  } catch (err) {
    console.error('Error fetching reviews:', err);
    res.status(500).json({ message: 'Failed to load reviews' });
  }
});

// POST /api/reviews - add a new public review
router.post('/', async (req, res) => {
  try {
    const { name, project, rating, comment, consent } = req.body;
    if (!name || !comment || !rating) {
      return res.status(400).json({ message: 'Name, rating, and review comment are required.' });
    }
    const review = await Review.create({
      name: String(name).trim(),
      project: project ? String(project).trim() : 'Home Star Housing',
      rating: Math.min(5, Math.max(1, Number(rating))),
      comment: String(comment).trim(),
      consent: consent !== false,
    });
    res.status(201).json(review);
  } catch (err) {
    console.error('Error saving review:', err);
    res.status(500).json({ message: 'Failed to submit review' });
  }
});

module.exports = router;
