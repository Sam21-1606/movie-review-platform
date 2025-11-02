import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { reviewService } from '../services/reviewService';

function AddReview() {
  const [formData, setFormData] = useState({
    movieTitle: '',
    rating: 5,
    comment: ''
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newReview = {
      movieTitle: formData.movieTitle,
      rating: parseInt(formData.rating),
      comment: formData.comment,
      userName: 'Current User'
    };
    
    reviewService.addReview(newReview);
    setShowAlert(true);
    setFormData({
      movieTitle: '',
      rating: 5,
      comment: ''
    });
    
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Header>
              <h4 className="mb-0">Add New Review</h4>
            </Card.Header>
            <Card.Body>
              {showAlert && (
                <Alert variant="success" className="mb-4">
                  Review submitted successfully!
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Movie Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="movieTitle"
                    value={formData.movieTitle}
                    onChange={handleChange}
                    placeholder="Enter movie title"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <Form.Select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                  >
                    <option value="1">⭐ (1) Poor</option>
                    <option value="2">⭐⭐ (2) Fair</option>
                    <option value="3">⭐⭐⭐ (3) Good</option>
                    <option value="4">⭐⭐⭐⭐ (4) Very Good</option>
                    <option value="5">⭐⭐⭐⭐⭐ (5) Excellent</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Your Review</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    placeholder="Share your thoughts about the movie..."
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary" type="submit" size="lg">
                    Submit Review
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AddReview;