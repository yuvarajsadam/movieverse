const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  posterUrl: { type: String }, // For "colour full" UI
  genre: { type: [String] },
  duration: { type: Number }, // in minutes
  releaseDate: { type: Date }
});

module.exports = mongoose.model("Movie", movieSchema);
