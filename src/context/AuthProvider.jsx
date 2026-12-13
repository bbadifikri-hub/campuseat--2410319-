import { useEffect, useState } from 'react'
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged, 
  updateProfile 
} from 'firebase/auth'
import { auth } from '../firebase.js' // Pastikan path betul
import { AuthContext } from './auth-context.js'
import { ensureUserProfile, subscribeToProfile } from '../services/users.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true until Firebase answers
  const [profile, setProfile] = useState(null) // todo B1
  useEffect(() => {
    let stopProfile= () => {}
    let profileGeneration = 0
    let active = true

    const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      const generation = ++profileGeneration
      stopProfile() // stop previous listener
      setUser(firebaseUser)
      if (!firebaseUser) {setProfile(null);setLoading(false); return}
      setLoading(true)
      try {
        await ensureUserProfile(firebaseUser)
      } catch (error) {
        console.error(error)
      }
      if (!active || generation !== profileGeneration) return
      stopProfile = subscribeToProfile(
  firebaseUser.uid,
  (p) => {
    console.log("Profile dijumpai:", p) 
    setProfile(p); 
    setLoading(false)
  },
  (err) => {
    console.error("RALAT BACA PROFILE:", err) // <--- TAMBAH INI
    setLoading(false)
  },
)
      
    })
    return () => {
      active = false
      ++profileGeneration
      stopAuth()
      stopProfile()
    }
  }, [])

  // Fungsi Register
  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName: name })
    await ensureUserProfile(credential.user, name)
    setUser({ ...credential.user, displayName: name })
  }

  // Fungsi Login (TODO 1 & 2 dari lab sheet)
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  function logout() {
    return signOut(auth)
  }

  const role = profile?.role ?? null
  const value = {
    user,profile, role, loading, register, login, loginWithGoogle, logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}