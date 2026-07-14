import { Plus } from "lucide-react";
import Header from "./components/Header";
import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import CategoryModal from "./components/CategoryModal";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notenest-notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("notenest-categories");
    return saved ? JSON.parse(saved) : ["Study", "Ideas", "Personal"];
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("notenest-theme") || "dark");
  const [view, setView] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("notenest-notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("notenest-categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("notenest-theme", theme);
    document.body.className = theme;
  }, [theme]);

  function addNote(note) {
    setNotes([note, ...notes]);
  }

  function trashNote(id) {
    setNotes(notes.map((n) => (n.id === id ? { ...n, trashed: true, pinned: false } : n)));
  }

  function restoreNote(id) {
    setNotes(notes.map((n) => (n.id === id ? { ...n, trashed: false } : n)));
  }

  function togglePin(id) {
    setNotes(notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  }

  function addCategory(name) {
    if (!categories.includes(name)) setCategories([...categories, name]);
  }

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function toggleFilterView() {
    setView((v) => (v === "pinned" ? "all" : "pinned"));
  }

  const searched = notes.filter((n) =>
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let visible = [];
  if (view === "trash") visible = searched.filter((n) => n.trashed);
  else if (view === "pinned") visible = searched.filter((n) => n.pinned && !n.trashed);
  else visible = searched.filter((n) => !n.trashed);

  return (
    <div className="layout">
      <Sidebar
        view={view}
        setView={(v) => (v === "categories" ? setShowModal(true) : setView(v))}
        theme={theme}
        toggleTheme={toggleTheme}
        onNewNote={() => setShowForm(true)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main>
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          noteCount={notes.filter((n) => !n.trashed).length}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onFilterClick={toggleFilterView}
          isPinnedFilter={view === "pinned"}
        />

        {visible.length === 0 ? (
          <p className="empty-state">
            {view === "trash" ? "Trash is empty." : "No notes yet."}
          </p>
        ) : (
          <div className="board">
            {visible.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                view={view}
                onDelete={trashNote}
                onPin={togglePin}
                onRestore={restoreNote}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <NoteForm
          onAddNote={addNote}
          categories={categories}
          onClose={() => setShowForm(false)}
        />
      )}

      {showModal && (
        <CategoryModal
          categories={categories}
          onAddCategory={addCategory}
          onClose={() => setShowModal(false)}
        />
      )}

      <button className="mobile-fab" onClick={() => setShowForm(true)}>
        <Plus size={22} />
      </button>

    </div>
  );
}

export default App;