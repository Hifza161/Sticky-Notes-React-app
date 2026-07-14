import { Pin, PinOff, Trash2, RotateCcw } from "lucide-react";

function NoteCard({ note, onDelete, onPin, onRestore, view }) {
  return (
    <div
      className={`note-card ${note.color}`}
      style={{ transform: `rotate(${note.rotation}deg)` }}
    >
      <div className="note-header">
        <span className="note-category">{note.category}</span>
        <div className="note-actions">
          {view === "trash" ? (
            <button onClick={() => onRestore(note.id)} title="Restore">
              <RotateCcw size={15} />
            </button>
          ) : (
            <>
              <button onClick={() => onPin(note.id)} title={note.pinned ? "Unpin" : "Pin"}>
                {note.pinned ? <PinOff size={15} /> : <Pin size={15} />}
              </button>
              <button onClick={() => onDelete(note.id)} title="Delete">
                <Trash2 size={15} />
              </button>
            </>
          )}
        </div>
      </div>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <small>{note.date}</small>
    </div>
  );
}

export default NoteCard;