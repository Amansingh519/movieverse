import { useNavigate } from "react-router-dom"

function Categories() {

  const navigate = useNavigate()

  const categories = [

    "Action",
    "Anime",
    "Marvel",
    "Comedy",
    "Sci-Fi",
    "Horror",
    "Bollywood"

  ]

  return (

    <div className="categories">

      <h1 className="category-title">
        Browse Categories
      </h1>

      <div className="category-grid">

        {categories.map((cat) => (

          <div

            className="category-card"

            key={cat}

            onClick={() =>
              navigate(`/search/${cat}`)
            }
          >

            {cat}

          </div>

        ))}

      </div>

    </div>

  )

}

export default Categories