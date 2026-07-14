import { useState, useRef, useEffect } from "react";

const COLORS = ["yellow", "green", "pink", "blue", "purple", "orange"];

function NoteForm({ onAddNote, categories, onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(categories[0] || "General");
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddNote({
      id: Date.now(),
      title,
      content,
      category,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.floor(Math.random() * 6) - 3,
      pinned: false,
      trashed: false,
      date: new Date().toLocaleDateString(),
    });

    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="note-form-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="modal-header-row">
          <h3>New Note</h3>
          <button type="button" className="close-x" onClick={onClose}>✕</button>
        </div>

        <input
          ref={titleRef}
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write something..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <button type="submit" className="submit-note-btn">+ Add Note</button>
      </form>
    </div>
  );
}

export default NoteForm;