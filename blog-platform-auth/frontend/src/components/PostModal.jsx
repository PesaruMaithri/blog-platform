// frontend/src/components/PostModal.jsx
import React, { useState, useEffect } from "react";

export default function PostModal({ open, initial, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setContent(initial.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [initial]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ title, content });
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{initial ? "Edit Post" : "New Post"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
