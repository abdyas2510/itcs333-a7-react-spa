export default function ItemList({ items, onSelect }) {
  if (items.length === 0) return <p>No items yet</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button onClick={() => onSelect(item)}>{item.name}</button>
        </li>
      ))}
    </ul>
  );
}
