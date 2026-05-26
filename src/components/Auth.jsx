import { useState, useEffect } from "react"

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth"

import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore"

import { auth } from "../firebase"
import { db } from "../firebase"

function Auth() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)
  const [watchlist, setWatchlist] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {

      if (currentUser) {

        setUser(currentUser)

        const userRef = doc(db, "users", currentUser.uid)

        const userSnap = await getDoc(userRef)

        if (userSnap.exists()) {

          setWatchlist(userSnap.data().watchlist || [])
          setFavorites(userSnap.data().favorites || [])

        }

      } else {

        setUser(null)

      }

    })

    return () => unsubscribe()

  }, [])

  const signup = async () => {

    try {

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      await setDoc(doc(db, "users", result.user.uid), {

        email: email,
        watchlist: [],
        favorites: [],
        history: [],

      })

      alert("Signup Successful 🚀")

    } catch (error) {

      alert(error.message)

    }

  }

  const login = async () => {

    try {

      await signInWithEmailAndPassword(auth, email, password)

      alert("Login Successful 🔥")

    } catch (error) {

      alert(error.message)

    }

  }

  const logout = async () => {

    await signOut(auth)

  }

  const addToWatchlist = async () => {

    const movie = prompt("Enter movie name")

    if (!movie) return

    const userRef = doc(db, "users", user.uid)

    await updateDoc(userRef, {

      watchlist: arrayUnion(movie),

    })

    setWatchlist([...watchlist, movie])

  }

  const addToFavorites = async () => {

    const movie = prompt("Enter favorite movie")

    if (!movie) return

    const userRef = doc(db, "users", user.uid)

    await updateDoc(userRef, {

      favorites: arrayUnion(movie),

    })

    setFavorites([...favorites, movie])

  }

    return (

    <div className="auth-container">

      <div className="auth-left">

        <h1>MovieVerse 🍿</h1>

        <p>
          Unlimited Movies, Trending Shows,
          Watchlist, Favorites and Personalized
          Experience.
        </p>

        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
          alt=""
        />

      </div>

      <div className="auth-right">

        {!user ? (

          <div className="auth-card">

            <h2>Welcome Back 👋</h2>

            <input
              type="email"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={signup}>
              Sign Up
            </button>

            <button onClick={login}>
              Login
            </button>

          </div>

        ) : (

          <div className="auth-card">

            <h2>Welcome 🔥</h2>

            <p>{user.email}</p>

            <button onClick={logout}>
              Logout
            </button>

            <button onClick={addToWatchlist}>
              Add Watchlist
            </button>

            <button onClick={addToFavorites}>
              Add Favorite
            </button>

            <div className="movie-data">

              <div>

                <h3>Watchlist</h3>

                {watchlist.map((movie, index) => (

                  <p key={index}>{movie}</p>

                ))}

              </div>

              <div>

                <h3>Favorites</h3>

                {favorites.map((movie, index) => (

                  <p key={index}>{movie}</p>

                ))}

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  )

}

export default Auth