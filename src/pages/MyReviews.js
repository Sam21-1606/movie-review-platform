import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { reviewService } from '../services/reviewService';

function MyReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = () => {
    const userReviews = reviewService.getUserReviews();
    setReviews(userReviews);
  };

  const handleDelete = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      reviewService.deleteReview(reviewId);
      loadReviews();
    }
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>My Reviews</h2>
          <p className="text-muted">Manage your movie reviews</p>
        </Col>
      </Row>

      <Row>
        <Col>
          {reviews.length === 0 ? (
            <Card className="text-center py-5">
              <Card.Body>
                <h5 className="text-muted">No reviews yet</h5>
                <p>Start reviewing movies to see them here!</p>
              </Card.Body>
            </Card>
          ) : (
            reviews.map(review => (
              <Card key={review.id} className="mb-3 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="mb-1">{review.movieTitle}</h5>
                      <Badge bg="warning" text="dark" className="mb-2">
                        ⭐ {review.rating}/5
                      </Badge>
                      <p className="mb-1">{review.comment}</p>
                      <small className="text-muted">
                        Reviewed on {new Date(review.timestamp).toLocaleDateString()}
                      </small>
                    </div>
                    <div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(review.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default MyReviews;