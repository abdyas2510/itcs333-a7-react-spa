// ITCS333 A7 — root component.
// Container that fetches /api/items, owns loading/error/selection state,
// and composes the ItemList, ItemDetail and AddItemForm components.
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

// Resolve against the current origin so the same relative API path works in
// the browser (dev server) and in the jsdom test environment.
const ORIGIN =
  typeof location !== 'undefined' && location.origin && location.origin !== 'null'
    ? location.origin
    : 'http://localhost';
const ITEMS_URL = `${ORIGIN}/api/items`;

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetch(ITEMS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) setError('Something went wrong while loading items.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(name) {
    const res = await fetch(ITEMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to add item');
    const created = await res.json();
    // Refresh the list with the newly created item.
    setItems((prev) => [...prev, created]);
  }

  return (
    <div className="app">
      <h1>Items</h1>

      <AddItemForm onAdd={handleAdd} />

      {loading && (
        <p role="status" className="loading">
          Loading…
        </p>
      )}

      {error && (
        <p role="alert" className="error">
          Error: {error}
        </p>
      )}

      {!loading && !error && <ItemList items={items} onSelect={setSelected} />}

      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
