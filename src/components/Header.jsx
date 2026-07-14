function Header({ theme, toggleTheme, noteCount }) {
  return (
    <div className="page-header">
      <div className="header-text">
        <h1><span className="pin-emoji">📌</span> Sticky Notes Board</h1>
        <p className="subtitle">Fun, colorful & interactive sticky notes board</p>
      </div>
      <div className="header-icons">
        <span className="note-count-badge">{noteCount} notes</span>
        <button className="icon-circle theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}

export default Header;