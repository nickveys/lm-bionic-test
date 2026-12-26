import { useMemo, useState } from 'react'
import './App.css'

const FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'active', label: 'ACTIVE' },
  { id: 'completed', label: 'DONE' },
]

let nextId = 1

function nextTask(text) {
  return { id: nextId++, text, done: false }
}

export default function App() {
  const [tasks, setTasks] = useState(() => [
    nextTask('Boot the neon queue'),
    nextTask('Patch the chrome panel'),
    nextTask('Ship before the grid goes dark'),
  ])
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () =>
      tasks.filter((task) =>
        filter === 'all' ? true : filter === 'active' ? !task.done : task.done,
      ),
    [tasks, filter],
  )
  const activeCount = tasks.filter((task) => !task.done).length
  const doneCount = tasks.length - activeCount

  function addTask(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTasks((current) => [...current, nextTask(text)])
    setDraft('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }

  function removeTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.done))
  }

  return (
    <main className="terminal">
      <header className="terminal__bar">
        <span className="terminal__lights" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <p className="terminal__title">GH-COPILOT // QUEUE — SESSION VOLATILE</p>
      </header>

      <div className="terminal__body">
        <h1 className="terminal__heading">TASK QUEUE</h1>
        <p className="terminal__status">
          {tasks.length === 0
            ? 'QUEUE EMPTY — AWAITING INPUT'
            : `${activeCount} ACTIVE · ${doneCount} COMPLETE · ${tasks.length} TOTAL`}
        </p>

        <form className="queue-form" onSubmit={addTask}>
          <label className="queue-form__prompt" htmlFor="task-input">
            &gt;_
          </label>
          <input
            id="task-input"
            className="queue-form__input"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a mission, hit ENTER…"
            autoComplete="off"
          />
          <button className="queue-form__submit" type="submit">
            ENQUEUE
          </button>
        </form>

        <div className="filters" role="group" aria-label="Filter tasks">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`filters__button${filter === option.id ? ' filters__button--active' : ''}`}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
          <button
            type="button"
            className="filters__clear"
            onClick={clearCompleted}
            disabled={doneCount === 0}
          >
            PURGE DONE
          </button>
        </div>

        {visible.length === 0 ? (
          <p className="queue-empty">
            {filter === 'all'
              ? 'No tasks in the queue. Enqueue one above.'
              : `No ${filter} tasks right now.`}
          </p>
        ) : (
          <ul className="queue">
            {visible.map((task) => (
              <li key={task.id} className={`queue__row${task.done ? ' queue__row--done' : ''}`}>
                <button
                  type="button"
                  className="queue__check"
                  aria-label={task.done ? `Reopen: ${task.text}` : `Complete: ${task.text}`}
                  aria-pressed={task.done}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.done ? '▣' : '▢'}
                </button>
                <span className="queue__text">{task.text}</span>
                <button
                  type="button"
                  className="queue__delete"
                  aria-label={`Delete: ${task.text}`}
                  onClick={() => removeTask(task.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="terminal__footnote">RAM ONLY — REFRESH PURGES THE QUEUE</p>
      </div>
    </main>
  )
}