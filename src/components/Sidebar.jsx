function Sidebar({ view, setView, theme, toggleTheme, onNewNote }) {
  const items = [
    { key: "all", label: "All Notes", icon: "📋" },
    { key: "pinned", label: "Pinned", icon: "⭐" },
    { key: "categories", label: "Categories", icon: "📁" },
    { key: "trash", label: "Trash", icon: "🗑" },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">📝 NoteNest</h2>

      <button className="new-note-btn" onClick={onNewNote}>
        + New Note
      </button>

      <nav>
        {items.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${view === item.key ? "active" : ""}`}
            onClick={() => setView(item.key)}
          >
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" onClick={() => setView("settings")}>
          ⚙️ Settings
        </button>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;