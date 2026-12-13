import { useState , useMemo, useCallback, useRef} from 'react'
import { useParams, useNavigate } from 'react-router'
import { useVendor} from '../hooks/useVendor.js'
import { useCart } from '../hooks/useCart.js'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed.js'
import MenuItemCard from '../components/MenuItemCard.jsx'
import MenuFilterBar from '../components/MenuFilterBar.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function VendorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { vendor, menu, loading, error } = useVendor(id)
  const vendorRef = useRef(vendor) // Simpan vendor dalam ref supaya tak hilang bila vendor berubah
  vendorRef.current = vendor
  const { addToCart } = useCart()
  const { addRecent } = useRecentlyViewed()

  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const handleAdd = useCallback((item)=>{
    const v = vendorRef.current
    if(!v) return
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      vendorId: v.id,
      vendorName: v.name,
      vendorOwnerUid: v.ownerUid, // TAMBAH lab 7
    })
  }, [addToCart])

  const handleViewItem = useCallback((item)=>{
    if(!vendor) return
    addRecent(item, vendor)
  }, [addRecent, vendor])

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [menu, searchTerm, activeCategory])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (!vendor) {
    return (
      <div className="card error">
        <p> Tak jumpa vendor ke? </p>
        <button className="btn" onClick={() => navigate('/')}>Kembali ke Utama</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
        <button
          className="btn"
          onClick={() => navigate('/')}
          style={{ backgroundColor: '#2a9d8f', color: 'white', padding: '8px 15px', width: 'auto', flexShrink: 0 }}
        >
          ← Back
        </button>
        <div>
          <h2 style={{ margin: 0 }}>{vendor.name}</h2>
          <p className="muted" style={{ margin: 0 }}>{vendor.location}</p>
        </div>
      </div>

      <MenuFilterBar
        onSearch={setSearchTerm}
        onCategoryChange={setActiveCategory}
        activeCategory={activeCategory}
      />

      {filteredMenu.length === 0 ? (
        <p className="muted" style={{ textAlign: 'center', padding: '30px' }}>
          Tiada menu sepadan dengan carian anda.
        </p>
      ) : (
        <div className="vendors-grid">
          {filteredMenu.map((item) => (
            <div key={item.id} onClick={() => handleViewItem(item)}>
             {/* <MenuItemCard
                item={item}
                onAdd={() =>
                  addToCart({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    qty: 1,
                    vendorId: vendor.id,
                    vendorName: vendor.name,
                    vendorOwnerUid: vendor.ownerUid, // TAMBAH lab 7
                  })
                }
              />*/}
              <MenuItemCard item={item} onAdd={handleAdd} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}