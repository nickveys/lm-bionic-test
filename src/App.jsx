import { useMemo, useRef, useState } from 'react'
import './App.css'

const FILTERS = ['all', 'active', 'completed']

const SEED_TODOS = [
  { id: 'seed-1', text: 'Rewire the holo-projector before the grid goes dark', done: false },
  { id: 'seed-2', text: 'Pick up synth-coffee and a fresh chrome charge', done: true },
  { id: 'seed-3', text: 'Meet Nova at Sector 7 — bring the encrypted drives', done: false },
]

function makeId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export default function App() {
  // No persistence by design: everything lives in useState only.
  // No localStorage / sessionStorage — a refresh wipes the grid.
  const [todos, setTodos] = useState(SEED_TODOS)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editDraft, setEditDraft] = useState('')
  const inputRef = useRef(null)

  const counts = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((t) => !t.done).length,
      completed: todos.filter((t) => t.done).length,
    }),
    [todos],
  )

  const visibleTodos = useMemo(
    () =>
      todos.filter((todo) =>
        filter === 'all' ? true : filter === 'active' ? !todo.done : todo.done,
      ),
    [todos, filter],
  )

  const progress = counts.total === 0 ? 0 : Math.round((counts.completed / counts.total) * 100)

  function addTodo(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTodos((prev) => [{ id: makeId(), text, done: false }, ...prev])
    setDraft('')
    inputRef.current?.focus()
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
    if (editingId === id) setEditingId(null)
  }

  function startEdit(todo) {
    setEditingId(todo.id)
    setEditDraft(todo.text)
  }

  function saveEdit(event) {
    event.preventDefault()
    const text = editDraft.trim()
    if (!text || !editingId) return
    setTodos((prev) => prev.map((todo) => (todo.id === editingId ? { ...todo, text } : todo)))
    setEditingId(null)
    setEditDraft('')
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.done))
    setEditingId(null)
  }

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">// SYS.TODO :: SECTOR_7 :: NODE 24.24.0</p>
        <h1>
          NEON<span className="slash">//</span>TASKS
        </h1>
        <p className="tagline">Plug in. Prioritise. Punch through the queue.</p>
      </header>

      <section className="panel" aria-label="Todo console">
        <form className="composer" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="new-todo">
            New task
          </label>
          <input
            ref={inputRef}
            id="new-todo"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Enter new directive…"
            maxLength={120}
            autoComplete="off"
          />
          <button type="submit" className="btn-primary">
            + JACK IN
          </button>
        </form>

        <div className="stats" aria-live="polite">
          <div className="stat">
            <span className="stat-value">{counts.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-value cyan">{counts.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat">
            <span className="stat-value magenta">{counts.completed}</span>
            <span className="stat-label">Cleared</span>
          </div>
          <div className="stat stat-progress">
            <span className="stat-label">Grid sync</span>
            <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" aria-label="Completion progress">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="stat-value">{progress}%</span>
          </div>
        </div>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter tasks">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                className={filter === name ? 'filter active' : 'filter'}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="btn-ghost" onClick={clearCompleted} disabled={counts.completed === 0}>
            Purge cleared ({counts.completed})
          </button>
        </div>

        {visibleTodos.length === 0 ? (
          <p className="empty">
            {filter === 'completed'
              ? 'No cleared directives yet. Go earn some credits.'
              : filter === 'active'
                ? 'All clear, runner. The queue is empty.'
                : 'Queue empty. Jack in and add your first directive.'}
          </p>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li key={todo.id} className={todo.done ? 'todo done' : 'todo'}>
                <input
                  type="checkbox"
                  className="todo-check"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  aria-label={`Mark "${todo.text}" as ${todo.done ? 'active' : 'done'}`}
                />
                {editingId === todo.id ? (
                  <form className="edit-form" onSubmit={saveEdit}>
                    <label className="sr-only" htmlFor={`edit-${todo.id}`}>
                      Edit task
                    </label>
                    <input
                      id={`edit-${todo.id}`}
                      type="text"
                      value={editDraft}
                      onChange={(event) => setEditDraft(event.target.value)}
                      maxLength={120}
                      autoFocus
                    />
                    <button type="submit" className="btn-small">
                      SAVE
                    </button>
                    <button
                      type="button"
                      className="btn-small ghost"
                      onClick={() => {
                        setEditingId(null)
                        setEditDraft('')
                      }}
                    >
                      CANCEL
                    </button>
                  </form>
                ) : (
                  <>
                    <span className="todo-text" onDoubleClick={() => startEdit(todo)} title="Double-click to edit">
                      {todo.text}
                    </span>
                    <span className="todo-actions">
                      <button type="button" className="icon-btn" onClick={() => startEdit(todo)} aria-label={`Edit "${todo.text}"`}>
                        ✎
                      </button>
                      <button type="button" className="icon-btn danger" onClick={() => removeTodo(todo.id)} aria-label={`Delete "${todo.text}"`}>
                        ✕
                      </button>
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="footer">
        <p>⚠ NO PERSISTENCE — state lives only in memory. Refresh and the grid resets.</p>
        <p>Double-click a task (or hit ✎) to edit it.</p>
      </footer>
    </main>
  )
}