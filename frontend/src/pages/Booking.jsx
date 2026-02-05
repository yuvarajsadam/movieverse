import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Booking = () => {
  const { id } = useParams(); // Movie ID
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Seat Grid Config
  const totalSeats = 60;
  const rows = 6;
  const cols = 10;

  useEffect(() => {
    // 1. Fetch Movie Details (We actually grab fetching from the list for now or could fetch single if API supported it. 
    // Since our simple API just returns all, we can filter or just fetch all movies provided we make that valid)
    // Ideally we add GET /api/movies/:id, but for now let's query the specific showtimes which usually populate movie info
    
    // Let's assume we fetch showtimes for this movie
    fetch(`http://localhost:5001/api/showtimes?movieId=${id}`)
      .then(res => res.json())
      .then(data => {
        setShowtimes(data);
        if(data.length > 0) setMovie(data[0].movieId); // Populate movie info from the populated field
        setLoading(false);
      });
  }, [id]);

  const handleSeatClick = (seatNum) => {
    if (!selectedShow) return alert("Please select a showtime first");
    if (selectedShow.bookedSeats.includes(seatNum)) return; // Taken

    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNum));
    } else {
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleBooking = async () => {
    if (!user) return navigate("/login");
    if (selectedSeats.length === 0) return alert("Select at least one seat");

    // Pass booking details to Payment Page
    navigate("/payment", { 
      state: { 
        show: selectedShow, 
        seats: selectedSeats, 
        totalPrice: selectedSeats.length * selectedShow.price,
        movie: movie
      } 
    });
  };

  if (loading) return <div className="container" style={{textAlign: 'center'}}>Loading...</div>;
  if (!movie && showtimes.length === 0) return <div className="container">No shows available for this movie yet.</div>;

  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Sidebar Info */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div className="card">
            {movie && (
              <>
                <img src={movie.posterUrl} alt={movie.title} style={{ width: '100%', borderRadius: '0.5rem', marginBottom: '1rem' }} />
                <h2>{movie.title}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{movie.description}</p>
                <div style={{ marginTop: '1rem' }}>
                  <strong>Genre:</strong> {movie.genre?.join(", ")} <br/>
                  <strong>Duration:</strong> {movie.duration} mins
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Booking Area */}
        <div style={{ flex: '2', minWidth: '300px' }}>
          {/* 1. Select Showtime */}
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Select Theater & Time</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {showtimes.map(show => (
              <div 
                key={show._id} 
                onClick={() => { setSelectedShow(show); setSelectedSeats([]); }}
                className="card"
                style={{ 
                  cursor: 'pointer', 
                  border: selectedShow?._id === show._id ? '2px solid #6366f1' : '1px solid var(--border)',
                  background: selectedShow?._id === show._id ? '#e0e7ff' : 'var(--card-bg)',
                  transition: 'all 0.2s',
                  transform: selectedShow?._id === show._id ? 'scale(1.02)' : 'none'
                }}
              >
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{show.theaterName}</h4>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <div>📍 {show.location}</div>
                  <div>🕒 {new Date(show.showDate).toLocaleString()}</div>
                  <div style={{ color: '#059669', fontWeight: 'bold', marginTop: '0.5rem' }}>₹{show.price}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 2. Select Seats */}
          {selectedShow && (
            <div className="card animate-fade-in">
              <h3 style={{ marginBottom: '1.5rem', textAlign: 'center', color: 'var(--text-main)' }}>Select Seats</h3>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: `repeat(${cols}, 1fr)`, 
                gap: '0.5rem',
                maxWidth: '600px',
                margin: '0 auto',
                padding: '1rem',
                background: '#f8fafc',
                borderRadius: '1rem',
                border: '1px solid var(--border)'
              }}>
                <div style={{ gridColumn: `1 / span ${cols}`, textAlign: 'center', marginBottom: '1rem', color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Screen</div>
                {[...Array(totalSeats)].map((_, i) => {
                  const seatNum = i + 1;
                  const isTaken = selectedShow.bookedSeats.includes(seatNum);
                  const isSelected = selectedSeats.includes(seatNum);
                  
                  return (
                    <div 
                      key={seatNum}
                      onClick={() => !isTaken && handleSeatClick(seatNum)}
                      style={{
                        aspectRatio: '1',
                        borderRadius: '0.35rem',
                        background: isTaken ? '#cbd5e1' : isSelected ? '#6366f1' : 'white',
                        border: isTaken ? 'none' : isSelected ? 'none' : '1px solid #cbd5e1',
                        cursor: isTaken ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: isTaken ? '#94a3b8' : isSelected ? 'white' : '#64748b',
                        boxShadow: isSelected ? '0 2px 4px rgba(99, 102, 241, 0.3)' : 'none',
                        transition: 'all 0.1s'
                      }}
                    >
                      {seatNum}
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Selected: <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{selectedSeats.length}</span> seats</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>Total: ₹{selectedSeats.length * selectedShow.price}</div>
                </div>
                <button onClick={handleBooking} className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
