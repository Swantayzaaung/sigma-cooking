import { useEffect, useState } from "react"
import { getDoc, getDocs, collection } from "firebase/firestore"
import { db,auth } from "./firebaseInit"
import { onAuthStateChanged } from "firebase/auth"
import AuthUser from "./components/Login"
import RecipesAndStudents from "./components/Recipes"
import "./App.css"

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    // Cleanup listener on unmount
    return () => unsubscribe()
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  return (

    <div style={{ padding: "1em", marginLeft:"auto", marginRight:"auto", backgroundColor:"#232835ff", color:"#e4e4e4ff", height:"100%"}}>
      <h1>Sigma Cooking</h1>
      <h2>Share your most auramaxxed recipes here</h2>

      <AuthUser />
      <RecipesAndStudents />
    </div>
  )
}

export default App
