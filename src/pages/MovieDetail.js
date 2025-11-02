import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Alert, Button, Form } from 'react-bootstrap';
import axios from 'axios';
import { reviewService } from '../services/reviewService';

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: '5', comment: '' });

  useEffect(() => {
    fetchMovieDetails();
    fetchReviews();
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.REACT_APP_TMDB_API_KEY}&language=en-US`
      );
      setMovie(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movie details:', error);
      setLoading(false);
    }
  };

  const fetchReviews = () => {
    const movieReviews = reviewService.getReviewsByMovie(id);
    setReviews(movieReviews);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    const review = {
      movieId: id,
      movieTitle: movie.title,
      rating: parseInt(newReview.rating),
      comment: newReview.comment,
      userName: 'Current User'
    };
    
    reviewService.addReview(review);
    setNewReview({ rating: '5', comment: '' });
    setShowReviewForm(false);
    fetchReviews();
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">Movie not found!</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : '/placeholder-movie.jpg'
              }
            />
          </Card>
        </Col>
        
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <h1>{movie.title}</h1>
              <div className="mb-3">
                <Badge bg="warning" text="dark" className="me-2">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </Badge>
                <Badge bg="secondary" className="me-2">
                  {movie.release_date?.split('-')[0]}
                </Badge>
                <Badge bg="info">
                  {movie.runtime} min
                </Badge>
              </div>
              
              <p className="lead">{movie.tagline}</p>
              <p>{movie.overview}</p>
              
              <div className="mt-3">
                <strong>Genres: </strong>
                {movie.genres?.map(genre => (
                  <Badge key={genre.id} bg="light" text="dark" className="me-1">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Reviews Section */}
          <Card className="mt-4 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Reviews ({reviews.length})</h5>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => setShowReviewForm(!showReviewForm)}
              >
                {showReviewForm ? 'Cancel' : 'Add Review'}
              </Button>
            </Card.Header>
            
            <Card.Body>
              {/* Add Review Form */}
              {showReviewForm && (
                <Form onSubmit={handleAddReview} className="mb-4 p-3 border rounded">
                  <h6>Add Your Review</h6>
                  <Form.Group className="mb-3">
                    <Form.Label>Rating</Form.Label>
                    <Form.Select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({...newReview, rating: e.target.value})}
                    >
                      <option value="1">⭐ (1) Poor</option>
                      <option value="2">⭐⭐ (2) Fair</option>
                      <option value="3">⭐⭐⭐ (3) Good</option>
                      <option value="4">⭐⭐⭐⭐ (4) Very Good</option>
                      <option value="5">⭐⭐⭐⭐⭐ (5) Excellent</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Review</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                      placeholder="Share your thoughts about this movie..."
                      required
                    />
                  </Form.Group>
                  <Button variant="success" type="submit" size="sm">
                    Submit Review
                  </Button>
                </Form>
              )}

              {/* Reviews List */}
              {reviews.length === 0 ? (
                <p className="text-muted">No reviews yet. Be the first to review!</p>
              ) : (
                reviews.map(review => (
                  <div key={review.id} className="border-bottom pb-3 mb-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong>{review.userName}</strong>
                        <Badge bg="warning" text="dark" className="ms-2">
                          ⭐ {review.rating}
                        </Badge>
                      </div>
                      <small className="text-muted">
                        {new Date(review.timestamp).toLocaleDateString()}
                      </small>
                    </div>
                    <p className="mt-2 mb-0">{review.comment}</p>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default MovieDetail;