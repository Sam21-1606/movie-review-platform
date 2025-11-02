const express = require('express');
const router = express.Router();

// Mock data - in real app, this would use Firebase Firestore
let reviews = [];

// GET all reviews
router.get('/', (req, res) => {
  res.json(reviews);
});

// GET reviews by movie ID
router.get('/movie/:movieId', (req, res) => {
  const movieReviews = reviews.filter(review => review.movieId === req.params.movieId);
  res.json(movieReviews);
});

// POST new review
router.post('/', (req, res) => {
  const { movieId, movieTitle, userName, rating, comment } = req.body;
  
  const newReview = {
    id: Date.now().toString(),
    movieId,
    movieTitle,
    userName,
    rating,
    comment,
    timestamp: new Date().toISOString()
  };
  
  reviews.push(newReview);
  res.status(201).json(newReview);
});

// PUT update review
router.put('/:id', (req, res) => {
  const { rating, comment } = req.body;
  const reviewIndex = reviews.findIndex(review => review.id === req.params.id);
  
  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }
  
  reviews[reviewIndex] = {
    ...reviews[reviewIndex],
    rating,
    comment,
    updatedAt: new Date().toISOString()
  };
  
  res.json(reviews[reviewIndex]);
});

// DELETE review
router.delete('/:id', (req, res) => {
  const reviewIndex = reviews.findIndex(review => review.id === req.params.id);
  
  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }
  
  reviews.splice(reviewIndex, 1);
  res.json({ message: 'Review deleted successfully' });
});

module.exports = router;