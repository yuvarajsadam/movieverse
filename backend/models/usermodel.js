const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
  location: { type: String, required: true },
  theaterName: { type: String, required: true },
  movieName: { type: String, required: true },
  booked: { type: [Number], default: [] },
})

// ✅ Unique combination of location + theater + movie
bookingSchema.index({ location: 1, theaterName: 1, movieName: 1 }, { unique: true })

module.exports = mongoose.model("Booking", bookingSchema)

