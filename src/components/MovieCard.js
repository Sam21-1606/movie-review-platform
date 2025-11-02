import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : '/placeholder-movie.jpg'
        }
        style={{ height: '300px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6">{movie.title}</Card.Title>
        <div className="mt-auto">
          <Badge bg="warning" text="dark" className="mb-2">
            ⭐ {movie.vote_average?.toFixed(1)}
          </Badge>
          <Card.Text className="text-muted small">
            {movie.release_date?.split('-')[0]}
          </Card.Text>
          <Link to={`/movie/${movie.id}`}>
            <Button variant="primary" size="sm" className="w-100">
              View Details
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;