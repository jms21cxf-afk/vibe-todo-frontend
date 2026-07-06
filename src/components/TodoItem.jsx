import { useEffect, useRef, useState } from "react";

function TodoItem({ todo, isEditing, onToggle, onDelete, onStartEdit, onSaveEdit }) {
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      setEditText(todo.text);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing, todo.text]);

  function handleBlur() {
    onSaveEdit(todo.id, editText);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      inputRef.current?.blur();
    }
    if (e.key === "Escape") {
      setEditText(todo.text);
      onSaveEdit(todo.id, todo.text, true);
    }
  }

  return (
    <li className={`todo-item${todo.done ? " done" : ""}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.done}
        disabled={isEditing}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          className="todo-edit-input"
          value={editText}
          maxLength={500}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span className="todo-text" onClick={() => onStartEdit(todo.id)}>
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <button
            type="button"
            className="btn-icon"
            title="수정"
            onClick={() => onStartEdit(todo.id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
        <button
          type="button"
          className="btn-icon btn-delete"
          title="삭제"
          onClick={() => onDelete(todo.id)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
