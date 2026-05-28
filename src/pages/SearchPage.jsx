import { useEffect, useState } from "react"

import {

  useParams,
  useNavigate

} from "react-router-dom"

import { searchMovies } from "../services/api"

function SearchPage() {

  const { query } = useParams()

  const navigate = useNavigate()

  const [movies, setMovies] = useState([])

  useEffect(() => {

    const fetchMovies = async () => {

      const results =
        await searchMovies(query)

      setMovies(results || [])

    }

    fetchMovies()

  }, [query])

  return (

    <div className="search-page">

      <h1>
        Search Results for "{query}"
      </h1>

      <div className="search-grid">

        {movies.map((movie) => (

          <div
            className="movie-card"
            key={movie.imdbID}

            onClick={() =>
              navigate(`/movie/${movie.imdbID}`)
            }
          >

            <img
              src={movie.Poster}
              alt={movie.Title}
            />

            <h3>{movie.Title}</h3>

            <p>{movie.Year}</p>

          </div>

        ))}

      </div>

    </div>

  )

}

export default SearchPage