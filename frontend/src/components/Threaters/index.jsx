 import "./index.css"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"

const Threaters = () => {
  const { location, theaterName, movieName } = useParams()

  const seats = Array.from({ length: 50 }, (_, i) => i + 1)
  const [booking, setBooking] = useState(null)
  const [selected, setSelected] = useState([])
  const [paymentMethod, setPaymentMethod] = useState("")
  const [isPaying, setIsPaying] = useState(false)

  const seatPrice = 200 // 💰 price per seat

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await fetch(
          `http://localhost:5001/bookings?location=${location}&theaterName=${theaterName}&movieName=${movieName}`
        )
        const data = await res.json()
        setBooking(data)
      } catch (err) {
        console.error("Failed to fetch:", err)
      }
    }
    fetchBooking()
  }, [location, theaterName, movieName])

  const handleSeatClick = (seat) => {
    if (booking?.booked.includes(seat)) return
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    )
  }

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method.")
      return
    }
    setIsPaying(true)
    setTimeout(() => {
      handleBookTickets()
    }, 1500)
  }

  const handleBookTickets = async () => {
    try {
      const res = await fetch(`http://localhost:5001/bookings/${booking._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booked: [...booking.booked, ...selected],
        }),
      })
      if (!res.ok) throw new Error("Booking failed")

      const updated = await res.json()
      setBooking(updated)
      setSelected([])
      setIsPaying(false)
      alert("✅ Payment successful! Ticket(s) booked.")
    } catch (err) {
      console.error(err)
      alert("❌ Booking failed. Try again.")
    }
  }

  if (!booking) return <h2>Loading...</h2>

  const totalPrice = selected.length * seatPrice

  return (
    <div className="b">
      <h2>
        {movieName} – {theaterName}, {location}
      </h2>

      <div className="t">
        {seats.map((seat) => {
          const isBooked = booking.booked.includes(seat)
          const isSelected = selected.includes(seat)

          return (
            <button
              key={seat}
              className="button"
              style={{
                backgroundColor: isBooked
                  ? "red"
                  : isSelected
                  ? "orange"
                  : "lightgreen",
              }}
              disabled={isBooked}
              onClick={() => handleSeatClick(seat)}
            >
              {seat}
            </button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="payment-section">
          <h3>🎟️ Selected Seats: {selected.join(", ")}</h3>
          <h4>Total: ₹{totalPrice}</h4>

          <div className="payment-methods">
            <label>
              <input
                type="radio"
                name="payment"
                value="UPI"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="Card"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Card
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="Cash"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash
            </label>
          </div>

          <button
            onClick={handlePayment}
            className="book-btn"
            disabled={isPaying}
          >
            {isPaying ? "Processing Payment..." : "Pay & Confirm Booking"}
          </button>
        </div>
      )}
    </div>
  )
}

export default Threaters
