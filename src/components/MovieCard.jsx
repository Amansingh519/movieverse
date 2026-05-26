function MovieCard({ movie }) {

  return (

    <div className="movie-card">

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <div className="overlay">

        <h2>{movie.Title}</h2>

        <p>
          Year: {movie.Year}
        </p>

        <p>
          Type: {movie.Type}
        </p>

      </div>

    </div>
  )
}

export default MovieCard