const express=require("express")
const mongoose=require("mongoose")
const dotenv=require("dotenv")
const Booking=require("./models/usermodel")
const User = require("./models/verifymodel1");
const cors = require("cors");
dotenv.config();
const app=express()
app.use(cors());
const port=process.env.PORT||5000
const connect=async()=>{
    try{
  await mongoose.connect(process.env.CONNECTION) 
    console.log("database connected successfully")
    }
    catch(error){
 console.error(`connection failed${error}`)
    }
}
connect()
 
app.use(express.json())
 app.get("/bookings", async (req, res) => {
  try {
    const { location, theaterName, movieName } = req.query

    let booking = await Booking.findOne({ location, theaterName, movieName })
    if (!booking) {
      booking = await Booking.create({ location, theaterName, movieName, booked: [] })
    }

    res.json(booking)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
 app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }})
  app.post("/users", async (req, res) => {
  try {
    const users = await User.insertOne(req.body) 
   res.status(201).json(users)
  } catch (err) {
      res.status(400).json({ error: err.message })
  }})
app.post("/bookings", async (req, res) => {
  try {
    const result = await Booking.insertMany(req.body) 
    res.status(201).json(result)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})
app.get("/bookings/theaters", async (req, res) => {
  try {
    const { location, movieName } = req.query;
    const query = {};
    if (location) query.location = location;
    if (movieName) query.movieName = movieName;

    const theaters = await Booking.find(query)
    res.json(theaters);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


 
app.put("/bookings/:id", async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: { booked: req.body.booked } },
      { new: true }
    )
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
 
 
app.listen(port,(req,res)=>{
    console.log(`server is running ${port}`)
})
