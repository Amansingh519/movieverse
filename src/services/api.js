import axios from "axios"

const API_KEY = "3b4631d6"

const BASE_URL = "https://www.omdbapi.com/"

export const searchMovies = async (movieName) => {

  const response = await axios.get(
    `${BASE_URL}?s=${movieName}&apikey=${API_KEY}`
  )

  return response.data.Search
}