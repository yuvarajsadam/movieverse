import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #8b5cf6, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Now Showing
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Book tickets for the latest Pan-Indian Blockbusters!</p>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie._id} className="movie-card">
            <img 
              src={movie.posterUrl} 
              onError={(e) => {e.target.onerror = null; e.target.src = "https://via.placeholder.com/300x450?text=No+Image"}}
              alt={movie.title} 
              className="movie-poster"
            />
            <div style={{ padding: '0.5rem' }}>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>{movie.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                {movie.genre?.map((g, i) => (
                  <span key={i} style={{ fontSize: '0.8rem', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: 600 }}>
                    {g}
                  </span>
                ))}
              </div>
              <Link to={`/movie/${movie._id}`} className="btn btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', marginTop: '1rem', textDecoration: 'none' }}>
                Book Tickets
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {movies.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
          <p>No movies available right now. Check back soon!</p>
        </div>
      )}
    </div>
  );
};

export default Home;
