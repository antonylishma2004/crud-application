import { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" },
  ]);

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Add or Update Item
  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    if (editId) {
      const updatedItems = items.map((item) =>
        item.id === editId ? { ...item, name: input } : item
      );

      setItems(updatedItems);
      setEditId(null);
    } else {
      const newItem = {
        id: Date.now(),
        name: input,
      };

      setItems([...items, newItem]);
    }

    setInput("");
  };

  // Delete Item
  const handleDelete = (id) => {
    const filteredItems = items.filter((item) => item.id !== id);
    setItems(filteredItems);
  };

  // Edit Item
  const handleEdit = (item) => {
    setInput(item.name);
    setEditId(item.id);
  };

  return (
    <div className="container">
      <div className="crud-box">
        <h1>CRUD Web App</h1>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Enter item name"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button type="submit">
            {editId ? "Update" : "Add Item"}
          </button>
        </form>

        <h2>Item List</h2>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Item Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="footer">
          © 2026 CRUD Web App. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default App;