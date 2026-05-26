import "./App.css"

import Navbar from "./components/Navbar"

import Hero from "./components/Hero"

import SearchBar from "./components/SearchBar"

import TrendingSlider from "./components/TrendingSlider"

import Auth from "./components/Auth"

function App() {

  return (

    <div className="app">

      <Navbar />

      <Hero />

    

      <TrendingSlider />

      <Auth />

    </div>

  )

}

export default App