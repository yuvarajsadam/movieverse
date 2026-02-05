const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Movie = require("./models/Movie");
const Showtime = require("./models/Showtime");
const verifyToken = require("./middleware/auth");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

// DB Connection
const connect = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION);
    console.log("Database connected successfully");
  } catch (error) {
    console.error(`Connection failed: ${error}`);
  }
};
connect();

// AUTH ROUTES
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// MOVIE ROUTES
app.get("/api/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/movies", verifyToken, async (req, res) => {
  try {
    // Ideally check if req.user.role === 'admin'
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// SHOWTIME ROUTES (The "allocating shows" part)
app.get("/api/showtimes", async (req, res) => {
  try {
    const { movieId, location, date } = req.query;
    const query = {};
    if (movieId) query.movieId = movieId;
    if (location) query.location = location;
    // Add date filtering logic if needed

    const showtimes = await Showtime.find(query).populate("movieId");
    res.json(showtimes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/showtimes", verifyToken, async (req, res) => {
  try {
    const showtime = new Showtime(req.body);
    await showtime.save();
    res.status(201).json(showtime);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/showtimes/:id/book", verifyToken, async (req, res) => {
  try {
    const { seats } = req.body; // Array of seat numbers
    const showtime = await Showtime.findById(req.params.id);
    if (!showtime) return res.status(404).json({ error: "Showtime not found" });

    // Check if seats are already booked
    const isTaken = seats.some(seat => showtime.bookedSeats.includes(seat));
    if (isTaken) return res.status(400).json({ error: "One or more seats already booked" });

    showtime.bookedSeats.push(...seats);
    await showtime.save();
    res.json(showtime);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Legacy/Compatibility Routes (Optional, can keep if needed for old frontend parts temporarily)
// ...

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
