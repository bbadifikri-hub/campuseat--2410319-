import { useEffect, useState,useCallback } from 'react'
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

  {/* Fungsi ni dipanggil dari VendorPage bila item diklik
  async function addRecent(item, vendor) {
    if (!user) return // Guest tak boleh simpan
    try {
      await addRecentToFirestore(user.uid, item, vendor)
    } catch (err) {
      console.error('Failed to add recent:', err)
    }
  }
*/}

// addRecent guna useCallback

const addRecent = useCallback(async (item, vendor) => {
  if (!user) return // Guest tak boleh simpan
  try {
    await addRecentToFirestore(user.uid, item, vendor)
  } catch (err) {
    console.error('Failed to add recent:', err)
  }
}, [user])


// clearRecent guna useCallback

const clearRecent = useCallback(async () => {
  if (!user) return // Guest tak boleh simpan
  try {
    const { db } = await import('../firebase.js')
    await setDoc(doc(db, 'recent', user.uid), { items: [] })
  } catch (err) {
    console.error('Failed to clear recent:', err)
  }
}, [user])

  return { recent, addRecent, clearRecent }
}