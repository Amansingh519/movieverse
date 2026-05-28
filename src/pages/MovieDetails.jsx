import { useEffect, useState } from "react"

import { useParams } from "react-router-dom"

function MovieDetails() {

  const { imdbID } = useParams()

  const [movie, setMovie] = useState(null)

  useEffect(() => {

    fetch(
      `https://www.omdbapi.com/?i=${imdbID}&apikey=3b4631d6`
    )
      .then((res) => res.json())
      .then((data) => setMovie(data))

  }, [imdbID])

  if (!movie) {

    return <h1>Loading...</h1>

  }

  return (

    <div className="details-page">

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <div className="details-content">

        <h1>{movie.Title}</h1>

        <p>
          ⭐ {movie.imdbRating}
        </p>

        <p>
          📅 {movie.Year}
        </p>

        <p>
          🎭 {movie.Genre}
        </p>

        <p>
          🎬 {movie.Director}
        </p>

        <p>
          🧑‍🤝‍🧑 {movie.Actors}
        </p>

        <p>
          📝 {movie.Plot}
        </p>

        <button

          className="trailer-btn"

          onClick={() =>

            window.open(

              `https://www.youtube.com/results?search_query=${movie.Title}+official+trailer`,

              "_blank"

            )

          }
        >

          ▶ Watch Trailer

        </button>

      </div>

    </div>

  )

}

export default MovieDetails