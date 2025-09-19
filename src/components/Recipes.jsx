import { useEffect, useState } from "react"
import { getDoc, getDocs, collection } from "firebase/firestore"
import { db } from "../firebaseInit"


function Recipes() {
  const [recipes, setRecipes] = useState([])
  useEffect(() => {
    const fetchRecipes = async () => {
      const snapshot = await getDocs(collection(db, "recipes"))
      const data = snapshot.docs.map(doc => ({id: doc.id, ...doc.data() }))
      setRecipes(data)
    }
    fetchRecipes()
  }, [])

  return (
    <div>
      <h1>All Recipes that have been posted🍔</h1>
      {recipes.length > 0 ? (
        recipes.map((item) => (
          <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
            <h2>{item.Title}</h2>
            <p>{item.Description}</p>
            <p>
              <strong>By:</strong> {item.Email}<br></br>
              <strong>Posted at:</strong> {item.PostedAt ? item.PostedAt.toDate().toLocaleString() : "Unknown"}
            </p>
          </div>
        ))
      ) : (
        <p>Loading recipes...</p>
      )}
    </div>
  )
}

export default Recipes