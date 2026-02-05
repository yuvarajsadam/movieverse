const mongoose = require("mongoose");

const showtimeSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  theaterName: { type: String, required: true },
  location: { type: String, required: true },
  showDate: { type: Date, required: true }, // Date and Time
  price: { type: Number, required: true },
  bookedSeats: { type: [Number], default: [] },
  totalSeats: { type: Number, default: 60 }
});

module.exports = mongoose.model("Showtime", showtimeSchema);
