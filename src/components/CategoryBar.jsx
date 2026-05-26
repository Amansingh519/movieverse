function CategoryBar({ setSearch }) {

  const categories = [
    "Hollywood",
    "Bollywood",
    "Anime",
    "Korean",
    "Japanese",
    "Chinese",
    "South Indian",
    "Marvel",
    "DC",
    "Series",
    "Netflix",
    "Action",
    "Comedy",
    "Horror"
  ]

  return (

    <div className="category-bar">

      {categories.map((category, index) => (

        <button
          key={index}
          onClick={() => setSearch(category)}
        >
          {category}
        </button>

      ))}

    </div>
  )
}

export default CategoryBar