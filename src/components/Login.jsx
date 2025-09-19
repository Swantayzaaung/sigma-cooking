import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { auth, db } from "../firebaseInit"
import 'bootstrap/dist/css/bootstrap.min.css';
import PostBox from "./Post"

function AuthUser() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)
  var errorMsg = ""

  // Sign up
  const handleSignup = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const currentUser = userCredential.user
      setUser(currentUser)
      
      console.log("Signed up:", userCredential.user)
    } catch (error) {
      console.error("Signup error:", error.message)
      document.querySelector("#errorMsg").innerHTML = error.message
    }
  }

  // Login
  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      setUser(userCredential.user)
      console.log("Logged in:", userCredential.user)
    } catch (error) {
      console.error("Login error:", error.message)
      document.querySelector("#errorMsg").innerHTML = error.message
    }
  }

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      console.log("Logged out")
    } catch (error) {
      console.error("Logout error:", error.message)
      document.querySelector("#errorMsg").innerHTML = error.message

    }
  }

  const [showPostBox, setShowPostBox] = useState(false)
  return (
    <div>
      
      {user ? (
        <>
          <h1>Welcome, {user.email}!</h1>
          <button onClick={handleLogout}>Logout</button>
          <button onClick={() => {
            setShowPostBox(!showPostBox);
            console.log(showPostBox)
          }}>
            {showPostBox ? "Close post box ❌" : "Post a new recipe! 😋"}
          </button>
          <PostBox visible={ showPostBox }/>
        </>
      ) : (
        <>
          <h1>Login/Sign up to your account 🔐</h1>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br /><br />
          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />
          <button onClick={handleSignup}>Sign Up</button>
          <button onClick={handleLogin}>Login</button>
          <div id="errorMsg"></div>
        </>
      )}
      <br></br>

    </div>
  )
}

export default AuthUser
