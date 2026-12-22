export default function ItemDetail({ item, onClose }) {
  return (
    <div>
      <h2>{item.name}</h2>
      {/* items added from the form only have a name */}
      <p>Price: {item.price ?? 'not set'}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
