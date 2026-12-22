import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === '') {
      setError('Name is required');
      return;
    }
    setSaving(true);
    try {
      // the POST is in App because the list is there
      await onAdd(name.trim());
      setName('');
      setError('');
    } catch (err) {
      setError('Could not add the item, try again');
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      {/* disabled while saving so a double click doesn't add it twice */}
      <button type="submit" disabled={saving}>Add</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
