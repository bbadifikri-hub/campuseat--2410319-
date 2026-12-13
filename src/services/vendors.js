import {
  collection, doc, onSnapshot, writeBatch,
  getDoc, setDoc, updateDoc, deleteDoc,
  serverTimestamp, addDoc,
  query, where,
} from 'firebase/firestore'
import { db } from '../firebase.js'
import {addToRecent} from '../features.js'

export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(
    q,
    (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))[0] ?? null),
    onError,
  )
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(
    q,
    (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name, location, openHours, isOpen: false,
    approved: false, ownerUid: user.uid, createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, 'vendors', vendorId), { isOpen })

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => {
      const data = snap.exists() ? snap.data() : { items: [] }
      onData(data.items || [])
    },
    onError,
  )
}

export async function addRecentToFirestore(uid, item, vendor) {
  const ref = doc(db, 'recent', uid)
  const entry = {
    id: item.id, name: item.name, price: item.price,
    vendorId: vendor.id, vendorName: vendor.name,
  }
  const snap = await getDoc(ref)
  const items = addToRecent(snap.exists() ? snap.data().items || [] : [], entry)
  await setDoc(ref, { items }, { merge: true })
}

export const clearRecentInFirestore = (uid) =>
  setDoc(doc(db, 'recent', uid), { items: [] })