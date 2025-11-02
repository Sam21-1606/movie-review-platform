import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import MovieCard from '../components/MovieCard';
import axios from 'axios';

function Movies() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  const fetchPopularMovies = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/popular?api_key=9a4b3543bcc1c85ee8d696c41363e090&language=en-US&page=1`
      );
      setMovies(response.data.results);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setLoading(false);
    }
  };

  const searchMovies = async (query) => {
    if (!query.trim()) {
      fetchPopularMovies();
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=9a4b3543bcc1c85ee8d696c41363e090&query=${query}&language=en-US&page=1`
      );
      setMovies(response.data.results);
      setLoading(false);
    } catch (error) {
      console.error('Error searching movies:', error);
      setLoading(false);
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>Discover Movies</h2>
          <InputGroup className="mb-4">
            <Form.Control
              type="text"
              placeholder="Search for movies..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                searchMovies(e.target.value);
              }}
            />
          </InputGroup>
        </Col>
      </Row>

      <Row>
        {loading ? (
          <Col>
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </Col>
        ) : (
          filteredMovies.map(movie => (
            <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <MovieCard movie={movie} />
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
}

export default Movies;