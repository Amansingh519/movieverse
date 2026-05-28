import { useState } from "react"

import "../styles/DarkMode.css"

function DarkMode() {

  const [dark, setDark] = useState(true)

  const toggleTheme = () => {

    setDark(!dark)

    document.body.classList.toggle(
      "light-mode"
    )

  }

  return (

    <button

      className="dark-toggle"

      onClick={toggleTheme}

    >

      {dark ? "🌙" : "☀️"}

    </button>

  )

}

export default DarkMode