import { FaFilm, FaSearch } from "react-icons/fa"

function Navbar() {

  return (

    <nav className="navbar">

      <div className="logo">

        <FaFilm />

        <h1>MovieVerse</h1>

      </div>

      <ul className="nav-links">

        <li>Home</li>
        <li>Movies</li>
        <li>Series</li>
        <li>Anime</li>

      </ul>

      <div className="nav-search">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search movies..."
        />

      </div>

    </nav>

  )

}

export default Navbar