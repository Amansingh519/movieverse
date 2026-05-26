function TrendingSlider() {

  const trending = [
    "Avengers",
    "Batman",
    "Naruto",
    "Jawan",
    "Interstellar",
    "Squid Game"
  ]

  return (

    <section className="trending-slider">

      <h2 className="trending-title">
  Trending Searches
</h2>
      <div className="slider-container">

        {trending.map((movie, index) => (

          <div
            className="slider-card"
            key={index}
          >

            <h3>{movie}</h3>

          </div>

        ))}

      </div>

    </section>
  )
}

export default TrendingSlider