import React, { useState } from "react";
import "./Notes.css";

function Notes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const maxChars = 200;

  const handleAddNote = () => {
    if (note.trim() !== "") {
      setNotes([...notes, note]);
      setNote("");
    }
  };

  const handleSaveNotes = () => {
    localStorage.setItem("notes", JSON.stringify(notes));
    alert("Notes saved successfully!");
  };

  const handleDeleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <div className="notes-container">
      <h1 className="notes-heading">Notes</h1>

      <div className="input-section">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a note..."
          maxLength={maxChars}
        />
        <p className="char-count">{maxChars - note.length} characters left</p>
        <div className="buttons">
          <button onClick={handleAddNote}>Add</button>
          <button onClick={handleSaveNotes}>Save</button>
        </div>
      </div>

      <div className="notes-list">
        {notes.map((n, index) => (
          <div key={index} className="note-card">
            <p>{n}</p>
            <button
              className="delete-btn"
              onClick={() => handleDeleteNote(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;