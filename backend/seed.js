const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Movie = require("./models/Movie");
const Showtime = require("./models/Showtime");

dotenv.config();

const movies = [
  {
    title: "Baahubali 2: The Conclusion",
    description: "When Shiva, the son of Bahubali, learns about his heritage, he begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom.",
    posterUrl: "https://image.tmdb.org/t/p/w500/2CAL2433ZeIihfX1Hb2139CX0pW.jpg",
    genre: ["Action", "Drama", "Fantasy"],
    duration: 167,
    releaseDate: new Date("2017-04-28")
  },
  {
    title: "RRR",
    description: "A fictitious story about two legendary revolutionaries and their journey away from home before they started fighting for their country in 1920s.",
    posterUrl: "https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg",
    genre: ["Action", "Drama", "History"],
    duration: 187,
    releaseDate: new Date("2022-03-24")
  },
  {
    title: "K.G.F: Chapter 2",
    description: "In the blood-soaked Kolar Gold Fields, Rocky's name strikes fear into his foes. While his allies look up to him, the government sees him as a threat to law and order.",
    posterUrl: "https://image.tmdb.org/t/p/w500/5DpNIccDQnoQPme5rdMZlh971xZ.jpg",
    genre: ["Action", "Crime", "Drama"],
    duration: 168,
    releaseDate: new Date("2022-04-14")
  },
  {
    title: "Kantara",
    description: "When greed paves the way for betrayal, scheming and murder, a young tribal reluctantly dons the traditions of his ancestors to seek justice.",
    posterUrl: "https://image.tmdb.org/t/p/w500/uHyfJx0of4XH3sE1j2qj8zWX9D.jpg",
    genre: ["Action", "Thriller", "Adventure"],
    duration: 148,
    releaseDate: new Date("2022-09-30")
  },
  {
    title: "Leo",
    description: "Parthiban is a mild-mannered cafe owner in Kashmir, who fends off a gang of murderous thugs and gains attention from a drug cartel claiming he was once a part of them.",
    posterUrl: "https://image.tmdb.org/t/p/w500/pD6sL4vntUOXHmuvJPPZAgvyfd9.jpg",
    genre: ["Action", "Crime", "Thriller"],
    duration: 164,
    releaseDate: new Date("2023-10-19")
  },
  {
    title: "Jailer",
    description: "A retired jailer goes on a manhunt to find his son's killers. But the road leads him to a familiar, albeit a bit darker place. Can he emerge from this complex situation successfully?",
    posterUrl: "https://image.tmdb.org/t/p/w500/tCkM6d3hHkF0X9gK0p8b7g6j1k.jpg",
    genre: ["Action", "Comedy", "Crime"],
    duration: 168,
    releaseDate: new Date("2023-08-10")
  },
  {
    title: "Salaar: Part 1 - Ceasefire",
    description: "A gang leader makes a promise to a dying friend to take on other criminal gangs.",
    posterUrl: "https://image.tmdb.org/t/p/w500/47QR8X9x6yX5w5k5z7v8t9s.jpg",
    genre: ["Action", "Thriller"],
    duration: 175,
    releaseDate: new Date("2023-12-22")
  },
   {
    title: "Hanu-Man",
    description: "An imaginary place called Anjanadri where the protagonist gets the powers of Hanuman and fights for Anjanadri.",
    posterUrl: "https://image.tmdb.org/t/p/w500/mH9wG9iZtZ3qj4o2l0nK1e.jpg",
    genre: ["Action", "Fantasy", "Adventure"],
    duration: 158,
    releaseDate: new Date("2024-01-12")
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION);
    console.log("Connected to DB for Seeding...");

    // Clear existing data
    await Movie.deleteMany({});
    await Showtime.deleteMany({});
    console.log("Cleared existing Movies and Showtimes.");

    // Insert Movies
    const createdMovies = await Movie.insertMany(movies);
    console.log(`Seeded ${createdMovies.length} movies.`);

    // Create Dummy Showtimes for each movie
    const showtimes = [];
    const theaters = [
      { name: "PVR Cinemas: VR Mall", city: "Chennai" },
      { name: "Sathyam Cinemas", city: "Chennai" },
      { name: "PVR: Forum Koramangala", city: "Bangalore" },
      { name: "INOX: Garuda Mall", city: "Bangalore" },
      { name: "Prasads Multiplex", city: "Hyderabad" },
      { name: "AMB Cinemas", city: "Hyderabad" },
      { name: "Lulu PVR", city: "Kochi" },
      { name: "PVR ICON: Phoenix", city: "Mumbai" }
    ];

    createdMovies.forEach(movie => {
      // Create random showtimes for each movie
      const numShows = Math.floor(Math.random() * 3) + 2; // 2 to 4 shows per movie
      
      for (let i = 0; i < numShows; i++) {
        const randomTheater = theaters[Math.floor(Math.random() * theaters.length)];
        const randomDay = new Date();
        randomDay.setDate(randomDay.getDate() + Math.floor(Math.random() * 3)); // Next 3 days
        
        // Random time between 10 AM and 10 PM
        const hours = 10 + Math.floor(Math.random() * 12);
        const minutes = Math.random() < 0.5 ? 0 : 30;
        randomDay.setHours(hours, minutes, 0, 0);

        showtimes.push({
          movieId: movie._id,
          theaterName: randomTheater.name,
          location: randomTheater.city,
          showDate: randomDay,
          price: [150, 200, 250, 300, 500][Math.floor(Math.random() * 5)], // Realistic rates
          totalSeats: 60,
          bookedSeats: []
        });
      }
    });

    await Showtime.insertMany(showtimes);
    console.log(`Seeded ${showtimes.length} showtimes.`);

    console.log("Database Seeded Successfully!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
