import { useEffect, useState } from "react"

import avengers from "../assets/posters/avengers.jpg"
import naruto from "../assets/posters/naruto.jpg"
import jawan from "../assets/posters/jawan.jpg"
import kgf from "../assets/posters/kgf.jpeg"
import squidgame from "../assets/posters/squidgame.jpeg"

const slides = [

  {
    title: "Avengers Endgame",
    desc: "Marvel's biggest battle.",
    image: avengers,
  },

  {
    title: "Naruto",
    desc: "Legendary ninja anime adventure.",
    image: naruto,
  },

  {
    title: "Jawan",
    desc: "Action packed Bollywood blockbuster.",
    image: jawan,
  },

  {
    title: "KGF Chapter 2",
    desc: "Powerful South Indian action drama.",
    image: kgf,
  },

  {
    title: "Squid Game",
    desc: "Deadly survival challenge thriller.",
    image: squidgame,
  },
{
  title: "Interstellar",
  desc: "A journey through space and time.",
  image:
    "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
},

{
  title: "Money Heist",
  desc: "The greatest robbery thriller series.",
  image:
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
},
]

function Hero() {

  const [current, setCurrent] = useState(0)

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )

    }, 4000)

    return () => clearInterval(interval)

  }, [])

  return (

    <div
      className="hero"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.3),
          rgba(0,0,0,0.5)
        ), url(${slides[current].image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      <div className="hero-content">

        <h1>{slides[current].title}</h1>

        <p>{slides[current].desc}</p>

        <div className="hero-buttons">

          <button className="watch-btn">
            ▶ Watch Now
          </button>

          <button className="info-btn">
            More Info
          </button>

        </div>

      </div>

    </div>

  )

}

export default Hero