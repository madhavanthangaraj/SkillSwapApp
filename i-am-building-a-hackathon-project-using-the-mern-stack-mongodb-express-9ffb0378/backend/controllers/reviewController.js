const Review = require('../models/Review');

const addReview = async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, reviewer: req.user._id });
    const populated = await review.populate(['reviewer', 'reviewee']);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId }).populate('reviewer', 'name');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addReview, getReviews };
