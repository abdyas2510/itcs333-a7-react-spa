// ITCS333 A7: items app
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  async function loadItems() {
    try {
      const res = await fetch('/api/items');
      // fetch doesn't throw on a 500, only when there is no connection
      if (!res.ok) throw new Error('status ' + res.status);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError('Error: could not load the items');
    }
    setLoading(false);
  }

  // the empty [] makes it run once, when the page opens
  useEffect(() => {
    loadItems();
  }, []);

  async function addItem(name) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('status ' + res.status);
    const item = await res.json();
    setItems((old) => [...old, item]);
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Items</h1>
      <AddItemForm onAdd={addItem} />
      <ItemList items={items} onSelect={setSelected} />
      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
