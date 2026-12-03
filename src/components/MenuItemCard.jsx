function MenuItemCard({ item, onAdd }) {
  const soldOut = item.available === false;

  {item.photoUrl ? (
  <img className="photo" src={item.photoUrl} alt={item.name} />
) : (
  <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
)}
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button
        className="btn"
        disabled={soldOut}
        onClick={(e) => { e.preventDefault(); onAdd(item); }}
        style={{ marginTop: 'auto' }} // Supaya butang sentiasa di bawah
      >
        {soldOut ? 'Sold out' : 'Add to cart'}
      </button>
    </article>
  );
}
export default MenuItemCard;