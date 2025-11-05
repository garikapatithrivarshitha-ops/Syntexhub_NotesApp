import React from "react";

const CreateNote = ({ inputText, setInputText, addNote }) => {
  return (
    <div className="create-note">
      <input
        type="text"
        placeholder="Write a note..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={addNote}>Add</button>
    </div>
  );
};

export default CreateNote;