import { useState } from "react"

import { searchMovies } from "../services/api"

function SearchBar() {

  const [query, setQuery] = useState("")
  const [movies, setMovies] = useState([])

  const handleSearch = async () => {

    if (!query) return

    const results = await searchMovies(query)

    setMovies(results || [])

  }

  return (

    <div className="search-container">

      <div className="search-bar">

        <input
          type="text"
          placeholder="Search movies worldwide..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

      <div className="movie-results">

        {movies.map((movie) => (

          <div
            className="movie-card"
            key={movie.imdbID}
          >

            <img
              src={movie.Poster}
              alt=""
            />

            <h3>{movie.Title}</h3>

            <p>{movie.Year}</p>

          </div>

        ))}

      </div>

    </div>

  )

}

export default SearchBar