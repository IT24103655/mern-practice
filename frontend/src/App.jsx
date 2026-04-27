import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');

  // Fetch all items on load
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('/api/items');
      setItems(res.data);
    } catch (err) {
      console.error('Error fetching items:', err);
    }
  };

  const addItem = async () => {
    if (!name) {
      setMessage('Name is required!');
      return;
    }
    try {
      await axios.post('/api/items', { name, price, description, quantity });
      setMessage('Item added successfully!');
      setName('');
      setPrice('');
      setDescription('');
      setQuantity('');
      fetchItems(); // Refresh the list
    } catch (err) {
      setMessage('Error adding item.');
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'Arial' }}>
      <h1>MERN Practice App</h1>

      <h2>Add New Item</h2>
      <div>
        <input
          placeholder="Name (required)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: 'block', marginBottom: '8px', padding: '6px', width: '100%' }}
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ display: 'block', marginBottom: '8px', padding: '6px', width: '100%' }}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: 'block', marginBottom: '8px', padding: '6px', width: '100%' }}
        />

        <input
          placeholder="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={{ display: 'block', marginBottom: '8px', padding: '6px', width: '100%' }}
        />

        <button onClick={addItem} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Add Item
        </button>
        {message && <p style={{ color: 'green' }}>{message}</p>}
      </div>

      <h2>All Items</h2>
      {items.length === 0 ? (
        <p>No items yet. Add one above!</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item._id} style={{ marginBottom: '12px' }}>
              <strong>{item.name}</strong>
              {item.price && ` — $${item.price}`}
              {item.description && <p style={{ margin: '2px 0' }}>{item.description}</p>}
              {item.quantity !== undefined && <p style={{ margin: '2px 0' }}>Quantity: {item.quantity}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
