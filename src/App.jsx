import "./App.css"

import {

  Routes,
  Route

} from "react-router-dom"

import Navbar from "./components/Navbar"

import Hero from "./components/Hero"

import Categories from "./components/Categories"

import Auth from "./components/Auth"

import SearchPage from "./pages/SearchPage"

import MovieDetails from "./pages/MovieDetails"

function Home() {

  return (

    <>

      <Navbar />

      <Hero />

      <Categories />

      <Auth />

    </>

  )

}

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/search/:query"
        element={<SearchPage />}
      />

      <Route
        path="/movie/:imdbID"
        element={<MovieDetails />}
      />

    </Routes>

  )

}

export default App