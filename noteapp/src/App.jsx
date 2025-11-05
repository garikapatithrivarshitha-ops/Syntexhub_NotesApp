import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAdd = () => {
    if (title.trim() === "" || content.trim() === "") return;
    setNotes([...notes, { title, content }]);
    setTitle("");
    setContent("");
  };

  const handleEdit = (index) => {
    setTitle(notes[index].title);
    setContent(notes[index].content);
    setEditIndex(index);
  };

  const handleSave = () => {
    if (editIndex === null) return;
    const updated = [...notes];
    updated[editIndex] = { title, content };
    setNotes(updated);
    setEditIndex(null);
    setTitle("");
    setContent("");
  };

  const handleDelete = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
    setEditIndex(null);
  };

  return (
    <div className="app-container">
      <h1 className="title">Notes</h1>

      <div className="note-input">
        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={50}
        />
        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={200}
        />

        <div className="note-buttons">
          <button className="add-btn" onClick={handleAdd}>
            Add
          </button>
          <button
            className="save-btn"
            onClick={handleSave}
            disabled={editIndex === null}
          >
            Save
          </button>
          <p className="char-left">{200 - content.length} characters left</p>
        </div>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="empty">No notes yet.</p>
        ) : (
          notes.map((note, index) => (
            <div className="note-card" key={index}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <div className="btns">
                <button className="edit-btn" onClick={() => handleEdit(index)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}