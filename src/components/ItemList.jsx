// Presentational list of items. Clicking an item asks the parent to select it.
export default function ItemList({ items, onSelect }) {
  if (!items || items.length === 0) {
    return <p>No items yet.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
