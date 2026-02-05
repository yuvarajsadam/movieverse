import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi"); // upi, card, netbanking
  const [processing, setProcessing] = useState(false);
  
  // UPI States
  const [vpa, setVpa] = useState("");
  
  // Card States
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  if (!state) {
    return <div className="container">Invalid Session. Please start again.</div>;
  }

  const { show, seats, totalPrice, movie } = state;

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate Payment Gateway delay
    setTimeout(async () => {
      try {
        // Actual Booking API Call
        const res = await fetch(`http://localhost:5001/api/showtimes/${show._id}/book`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify({ seats: seats })
        });

        if (!res.ok) throw new Error("Booking Failed");

        alert("Payment Successful! Ticket Booked.");
        navigate("/");
        
      } catch (err) {
        alert("Payment Failed: " + err.message);
        setProcessing(false);
      }
    }, 2000);
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Order Summary */}
        <div className="card">
          <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>Order Summary</h3>
          {movie && (
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
               <img src={movie.posterUrl} alt="Poster" style={{ width: '60px', borderRadius: '4px' }} />
               <div>
                 <div style={{ fontWeight: 'bold' }}>{movie.title}</div>
                 <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{movie.genre?.join(", ")}</div>
               </div>
            </div>
          )}
          <div style={{ marginBottom: '0.5rem' }}><strong>Theater:</strong> {show.theaterName}</div>
          <div style={{ marginBottom: '0.5rem' }}><strong>Location:</strong> {show.location}</div>
          <div style={{ marginBottom: '0.5rem' }}><strong>Date:</strong> {new Date(show.showDate).toLocaleString()}</div>
          <div style={{ marginBottom: '1rem' }}><strong>Seats:</strong> {seats.join(", ")}</div>
          
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>Amount Payable</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>

        {/* Payment Options */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Payment Method</h3>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <button 
              onClick={() => setMethod("upi")}
              className="btn" 
              style={{ flex: 1, background: method === 'upi' ? '#e0e7ff' : '#f8fafc', border: method === 'upi' ? '2px solid var(--primary)' : '1px solid var(--border)', color: method === 'upi' ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              UPI
            </button>
            <button 
              onClick={() => setMethod("card")}
              className="btn" 
              style={{ flex: 1, background: method === 'card' ? '#e0e7ff' : '#f8fafc', border: method === 'card' ? '2px solid var(--primary)' : '1px solid var(--border)', color: method === 'card' ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              Card
            </button>
          </div>

          <form onSubmit={handlePayment}>
            {method === "upi" ? (
              <div className="animate-fade-in">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>UPI ID (Google Pay / PhonePe)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="example@upi" 
                  value={vpa}
                  onChange={(e) => setVpa(e.target.value)}
                  required
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  A payment request will be sent to your UPI app.
                </div>
              </div>
            ) : (
              <div className="animate-fade-in">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Card Number</label>
                <input type="text" className="input-field" placeholder="0000 0000 0000 0000" maxLength="19" required value={cardNumber} onChange={e => setCardNumber(e.target.value)} />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Expiry</label>
                    <input type="text" className="input-field" placeholder="MM/YY" maxLength="5" required value={expiry} onChange={e => setExpiry(e.target.value)} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>CVV</label>
                    <input type="password" className="input-field" placeholder="123" maxLength="3" required value={cvv} onChange={e => setCvv(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            <button disabled={processing} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              {processing ? "Processing..." : `Pay ₹${totalPrice}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
