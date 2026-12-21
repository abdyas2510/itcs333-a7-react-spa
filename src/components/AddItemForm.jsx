import { useState } from 'react';

// Add-item form. Validates a non-empty name before asking the parent to POST.
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }
    setError('');
    await onAdd(name.trim());
    setName('');
  }

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit">Add</button>
      {error && (
        <span role="alert" className="form-error">
          {error}
        </span>
      )}
    </form>
  );
}
