import { useEffect, useState } from 'react'
import { subscribeToRecent, addRecentToFirestore } from '../services/vendors.js'
import { useAuth } from './useAuth.js'

export function useRecentlyViewed() {
  const { user } = useAuth()
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Kalau guest (tak login), kosongkan je
    if (!user) {
      setRecent([])
      setLoading(false)
      return
    }

    setLoading(true)
    const unsubscribe = subscribeToRecent(
      user.uid,
      (data) => {
        setRecent(data)
        setLoading(false)
      },
      (err) => {
        console.error(err)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [user])

  // Fungsi ni dipanggil dari VendorPage bila item diklik
  async function addRecent(item, vendor) {
    if (!user) return // Guest tak boleh simpan
    try {
      await addRecentToFirestore(user.uid, item, vendor)
    } catch (err) {
      console.error('Failed to add recent:', err)
    }
  }

  async function clearRecent() {
    if (!user) return
    try {
      // Kita set items kepada array kosong dalam Firestore
      const { doc, setDoc } = await import('firebase/firestore') // Dynamic import
      const { db } = await import('../firebase.js')
      await setDoc(doc(db, 'recent', user.uid), { items: [] })
    } catch (err) {
      console.error('Failed to clear recent:', err)
    }
  }

  return { recent, addRecent, clearRecent }
}