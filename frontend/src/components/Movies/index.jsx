import './index.css'
import { useState,useEffect } from "react"

import { useNavigate} from 'react-router-dom'

const movies = [
  {
    _id: "1",
    title: "Leo",
    director: "Lokesh Kanagaraj",
    genre: "Action/Thriller",
    rating: 7.9,
    poster: "https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg"
  },
  {
 
    _id: "2",
    title: "Dune: Part Two",
    director: "Denis Villeneuve",
    genre: "Sci-Fi",
    rating: 8.7,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dune_%282021_film%29.jpg/250px-Dune_%282021_film%29.jpg"
  },
  {
    _id: "3",
    title: "Jawan",
    director: "Atlee Kumar",
    genre: "Action/Drama",
    rating: 8.2,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/3/39/Jawan_film_poster.jpg/250px-Jawan_film_poster.jpg "
  },
  {
    _id: "4",
    title: "Oppenheimer",
    director: "Christopher Nolan",
    genre: "Biography/Drama",
    rating: 9.0,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/250px-Oppenheimer_%28film%29.jpg"
  },
  {
    _id: "5",
    title: "Kalki 2898 AD",
    director: "Nag Ashwin",
    genre: "Sci-Fi/Action",
    rating: 8.4,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Kalki_2898_AD.jpg/250px-Kalki_2898_AD.jpg"
  },
  {
    _id: "6",
    title: "Vikram",
    director: "Lokesh Kanagaraj",
    genre: "Action/Thriller",
    rating: 8.3,
    poster: "https://upload.wikimedia.org/wikipedia/en/9/93/Vikram_2022_poster.jpg"
  },
   
  {
    _id: "7",
    title: "Pushpa 2: The Rule",
    director: "Sukumar",
    genre: "Action/Drama",
    rating: 8.0,
    poster:"https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_2-_The_Rule.jpg"
  },
  {
    _id: "8",
    title: "Dasara",
    director: "Srikanth Odela",
    genre: "Action/Drama",
    rating: 8.2,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Dasara_Film.jpg/250px-Dasara_Film.jpg"
  },
   
]

const Movies = () => {
  const navigate=useNavigate()
 
  const navigator1=(id)=>{
  
    navigate(`/location/${id}`)
  }
    
  return (
    <div className="movie-list">
      <ul>
        {movies.map(movie => (
          <li key={movie._id} className="movie-card">
            <img src={movie.poster} alt={movie.title} className="poster" />
            <h2>{movie.title}</h2>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Rating:</strong> {movie.rating}</p>
            <button type="button" onClick={()=>navigator1(movie._id)}>Book now</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Movies
