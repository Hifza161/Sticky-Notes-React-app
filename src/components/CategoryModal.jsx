import { useState } from "react";

function CategoryModal({ categories, onAddCategory, onClose }) {
  const [name, setName] = useState("");

  function handleAdd() {
    if (!name.trim()) return;
    onAddCategory(name.trim());
    setName("");
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Categories</h3>
        <ul className="category-list">
          {categories.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className="modal-row">
          <input
            type="text"
            placeholder="New category"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default CategoryModal;