function Sidebar({ view, setView, theme, toggleTheme, onNewNote, isOpen, onClose }) {
  const items = [
    { key: "all", label: "All Notes", icon: "📋" },
    { key: "pinned", label: "Pinned", icon: "⭐" },
    { key: "categories", label: "Categories", icon: "📁" },
    { key: "trash", label: "Trash", icon: "🗑" },
  ];

  function handleNavClick(key) {
    setView(key);
    onClose();
  }

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <h2 className="logo">📝 NoteNest</h2>
          <button className="sidebar-close" onClick={onClose}>✕</button>
        </div>

        <button
          className="new-note-btn"
          onClick={() => {
            onNewNote();
            onClose();
          }}
        >
          + New Note
        </button>

        <nav>
          {items.map((item) => (
            <button
              key={item.key}
              className={`nav-item ${view === item.key ? "active" : ""}`}
              onClick={() => handleNavClick(item.key)}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={() => handleNavClick("settings")}>
            ⚙️ Settings
          </button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;