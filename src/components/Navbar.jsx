import { useNavigate } from "react-router-dom"

import SearchBar from "./SearchBar"
import DarkMode from "./DarkMode"
function Navbar() {

  const navigate = useNavigate()

  return (

    <nav className="navbar">

      <div

        className="logo"

        onClick={() => navigate("/")}

      >
        🎬 MovieVerse
      </div>

      <ul className="nav-links">

        <li
          onClick={() => navigate("/")}
        >
          Home
        </li>

        <li
          onClick={() =>
            navigate("/search/movie")
          }
        >
          Movies
        </li>

        <li
          onClick={() =>
            navigate("/search/series")
          }
        >
          Series
        </li>

        <li
          onClick={() =>
            navigate("/search/anime")
          }
        >
          Anime
        </li>

      </ul>

      <SearchBar />
    <DarkMode />
    </nav>

  )

}

export default Navbar