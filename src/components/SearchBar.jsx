import { useState } from "react"

import { useNavigate } from "react-router-dom"

function SearchBar() {

  const [query, setQuery] = useState("")

  const navigate = useNavigate()

  const handleSearch = () => {

    if (!query) return

    navigate(`/search/${query}`)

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

          onKeyDown={(e) => {

            if (e.key === "Enter") {

              handleSearch()

            }

          }}
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

    </div>

  )

}

export default SearchBar