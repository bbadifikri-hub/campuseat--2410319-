import {
  collection, doc, onSnapshot, query, where,
  serverTimestamp, writeBatch, updateDoc, deleteDoc,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export async function placeOrders(user, cart, details) {
  const byVendor = new Map()
  // 1. Kumpul item dalam cart ikut vendorId
  for (const line of cart) {
    const vendorId = line.vendorId
    if (!vendorId) continue
    const arr = byVendor.get(vendorId) ?? []
    byVendor.set(vendorId, [...arr, line])
  }

  // 2. Cipta batch SELEPAS kumpul data
  const batch = writeBatch(db)

  // 3. Loop untuk masukkan ke Firestore
  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders'))
    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].vendorName,
      vendorOwnerUid: lines[0].vendorOwnerUid ?? null, // Untuk Vendor dashboard
      items: lines.map((l) => ({ itemId: l.id, name: l.name, price: l.price, qty: l.qty })),
      total: lines.reduce((s, l) => s + l.price * l.qty, 0),
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }
  
  await batch.commit()
}

export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
  return onSnapshot(
    q,
    (snap) => {
      const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      const t = (o) => o.createdAt?.toMillis?.() ?? 0
      orders.sort((a, b) => t(b) - t(a))
      onData(orders)
    },
    onError,
  )
}

export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(collection(db, 'orders'), where('vendorOwnerUid', '==', ownerUid))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, 'orders', orderId), { status })