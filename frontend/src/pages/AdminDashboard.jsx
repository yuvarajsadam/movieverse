import { useState } from "react";

const AdminDashboard = () => {
  const [movie, setMovie] = useState({ title: "", description: "", posterUrl: "", genre: "", duration: 0 });
  const [showtime, setShowtime] = useState({ movieId: "", theaterName: "", location: "", showDate: "", price: 0 });
  const [movies, setMovies] = useState([]); // Need to fetch movies to populate dropdown
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  // Fetch movies on mount for the dropdown
  useState(() => {
    fetch("http://localhost:5001/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  const handleMovieSubmit = async (e) => {
    e.preventDefault();
    try {
      const formattedMovie = { ...movie, genre: movie.genre.split(",").map(g => g.trim()) };
      const res = await fetch("http://localhost:5001/api/movies", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(formattedMovie),
      });
      if (!res.ok) throw new Error("Failed to add movie");
      setSuccess("Movie added!");
      setMovie({ title: "", description: "", posterUrl: "", genre: "", duration: 0 });
      // Refresh list
      fetch("http://localhost:5001/api/movies").then(res => res.json()).then(data => setMovies(data));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleShowtimeSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5001/api/showtimes", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(showtime),
      });
      if (!res.ok) throw new Error("Failed to add showtime");
      setSuccess("Showtime added!");
      setShowtime({ movieId: "", theaterName: "", location: "", showDate: "", price: 0 });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>
      {success && <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>{success}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* ADD MOVIE FORM */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Add New Movie</h3>
          <form onSubmit={handleMovieSubmit}>
            <input className="input-field" placeholder="Title" value={movie.title} onChange={e => setMovie({...movie, title: e.target.value})} required />
            <textarea className="input-field" placeholder="Description" value={movie.description} onChange={e => setMovie({...movie, description: e.target.value})} rows="3"></textarea>
            <input className="input-field" placeholder="Poster URL" value={movie.posterUrl} onChange={e => setMovie({...movie, posterUrl: e.target.value})} />
            <input className="input-field" placeholder="Genres (comma separated)" value={movie.genre} onChange={e => setMovie({...movie, genre: e.target.value})} />
            <input className="input-field" type="number" placeholder="Duration (min)" value={movie.duration} onChange={e => setMovie({...movie, duration: e.target.value})} />
            <button className="btn btn-primary" style={{ width: '100%' }}>Add Movie</button>
          </form>
        </div>

        {/* ADD SHOWTIME FORM */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Add Showtime</h3>
          <form onSubmit={handleShowtimeSubmit}>
            <select className="input-field" value={showtime.movieId} onChange={e => setShowtime({...showtime, movieId: e.target.value})} required>
              <option value="">Select Movie</option>
              {movies.map(m => (
                <option key={m._id} value={m._id}>{m.title}</option>
              ))}
            </select>
            <input className="input-field" placeholder="Theater Name" value={showtime.theaterName} onChange={e => setShowtime({...showtime, theaterName: e.target.value})} required />
            <input className="input-field" placeholder="Location" value={showtime.location} onChange={e => setShowtime({...showtime, location: e.target.value})} required />
            <input className="input-field" type="datetime-local" value={showtime.showDate} onChange={e => setShowtime({...showtime, showDate: e.target.value})} required />
            <input className="input-field" type="number" placeholder="Price" value={showtime.price} onChange={e => setShowtime({...showtime, price: e.target.value})} required />
            <button className="btn btn-primary" style={{ width: '100%' }}>Add Showtime</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
