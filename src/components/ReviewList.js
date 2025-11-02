import React from 'react';
import { Card, Badge } from 'react-bootstrap';

function ReviewList({ reviews, movieId }) {
  return (
    <Card className="mt-4 shadow-sm">
      <Card.Header>
        <h5 className="mb-0">Reviews ({reviews.length})</h5>
      </Card.Header>
      <Card.Body>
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
  );
}

export default ReviewList;