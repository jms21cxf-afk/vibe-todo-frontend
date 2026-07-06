import { useCallback, useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo as deleteTodoApi,
  fetchTodos,
  updateTodo,
} from "./api/todos.js";
import TodoItem from "./components/TodoItem.jsx";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadTodos = useCallback(async () => {
    const data = await fetchTodos();
    setTodos(data);
    setLoadError(false);
  }, []);

  useEffect(() => {
    loadTodos().catch(() => setLoadError(true));
  }, [loadTodos]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || submitting) return;

    try {
      setSubmitting(true);
      await createTodo(trimmed);
      setInputText("");
      await loadTodos();
    } catch (error) {
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(id) {
    const todo = todos.find((item) => item.id === id);
    if (!todo) return;

    try {
      await updateTodo(id, { done: !todo.done });
      await loadTodos();
    } catch (error) {
      alert(error.message);
    }
  }

  async function handleDelete(id) {
    if (editingId === id) setEditingId(null);

    try {
      await deleteTodoApi(id);
      await loadTodos();
    } catch (error) {
      alert(error.message);
    }
  }

  async function handleSaveEdit(id, newText, cancel = false) {
    if (cancel) {
      setEditingId(null);
      return;
    }

    const trimmed = newText.trim();
    const todo = todos.find((item) => item.id === id);

    if (!trimmed) {
      await handleDelete(id);
      return;
    }

    if (todo && todo.text !== trimmed) {
      try {
        await updateTodo(id, { text: trimmed });
        await loadTodos();
      } catch (error) {
        alert(error.message);
        return;
      }
    }

    setEditingId(null);
  }

  const doneCount = todos.filter((todo) => todo.done).length;

  return (
    <div className="app">
      <header className="header">
        <h1>할일 목록</h1>
        <p className="subtitle">오늘 해야 할 일을 관리하세요</p>
      </header>

      {loadError && (
        <div className="load-error">
          백엔드 서버에 연결할 수 없습니다. MongoDB와{" "}
          <code>node index.js</code>로 서버를 실행했는지 확인해 주세요.
        </div>
      )}

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="todo-input"
          placeholder="새 할일을 입력하세요..."
          autoComplete="off"
          maxLength={500}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit" className="btn btn-add" disabled={submitting}>
          추가
        </button>
      </form>

      <div className="stats">
        <span>{todos.length}개</span>
        <span className="stats-divider">·</span>
        <span>완료 {doneCount}</span>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditing={editingId === todo.id}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onStartEdit={setEditingId}
            onSaveEdit={handleSaveEdit}
          />
        ))}
      </ul>

      {todos.length === 0 && !loadError && (
        <p className="empty-message">할일이 없습니다. 위에서 새 할일을 추가해 보세요.</p>
      )}
    </div>
  );
}

export default App;
