// Detail view for a single selected item.
export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <section aria-label="Item details" className="item-detail">
      <h2>{item.name}</h2>
      <p>Price: ${item.price}</p>
      <button type="button" onClick={onClose}>
        Back
      </button>
    </section>
  );
}
