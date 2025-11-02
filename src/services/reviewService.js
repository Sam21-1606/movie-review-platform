// Simple local storage based review system
export const reviewService = {
  // Get all reviews
  getReviews: () => {
    const reviews = localStorage.getItem('movieReviews');
    return reviews ? JSON.parse(reviews) : [];
  },

  // Add new review
  addReview: (review) => {
    const reviews = reviewService.getReviews();
    const newReview = {
      id: Date.now().toString(),
      ...review,
      timestamp: new Date().toISOString()
    };
    reviews.push(newReview);
    localStorage.setItem('movieReviews', JSON.stringify(reviews));
    return newReview;
  },

  // Update review
  updateReview: (id, updatedReview) => {
    const reviews = reviewService.getReviews();
    const index = reviews.findIndex(review => review.id === id);
    if (index !== -1) {
      reviews[index] = { 
        ...reviews[index], 
        ...updatedReview,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('movieReviews', JSON.stringify(reviews));
      return reviews[index];
    }
    return null;
  },

  // Delete review
  deleteReview: (id) => {
    const reviews = reviewService.getReviews();
    const filteredReviews = reviews.filter(review => review.id !== id);
    localStorage.setItem('movieReviews', JSON.stringify(filteredReviews));
    return true;
  },

  // Get reviews by movie ID
  getReviewsByMovie: (movieId) => {
    const reviews = reviewService.getReviews();
    return reviews.filter(review => review.movieId === movieId);
  },

  // Get user reviews
  getUserReviews: () => {
    const reviews = reviewService.getReviews();
    // For demo, we'll use a fixed username
    return reviews.filter(review => review.userName === 'Current User');
  }
};