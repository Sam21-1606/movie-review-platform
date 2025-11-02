import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <div className="text-center mb-5">
            <h1 className="display-4">Welcome to MovieReviews</h1>
            <p className="lead">Discover, Review, and Share Your Favorite Movies</p>
          </div>
        </Col>
      </Row>
      
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>🎭 Browse Movies</Card.Title>
              <Card.Text>
                Explore thousands of movies from our extensive database. Find your next favorite film!
              </Card.Text>
              <Link to="/movies">
                <Button variant="primary">Explore Movies</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>⭐ Write Reviews</Card.Title>
              <Card.Text>
                Share your thoughts and ratings for movies you've watched. Help others discover great films!
              </Card.Text>
              <Link to="/add-review">
                <Button variant="success">Add Review</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>📚 Your Reviews</Card.Title>
              <Card.Text>
                Manage all your reviews in one place. Edit, update, or remove your reviews anytime.
              </Card.Text>
              <Link to="/my-reviews">
                <Button variant="info">My Reviews</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;