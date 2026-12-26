import ElectricBorder from './components/ElectricBorder.jsx'
import './App.css'

const APPS = [
  {
    slug: 'lm-studio',
    name: 'LM-STUDIO',
    tag: 'ORIGINAL BUILD // 001',
    description:
      'The first cyberpunk todo deck. Neon panels, in-memory state, zero persistence — every refresh resets the grid.',
    accent: 'cyan',
  },
  {
    slug: 'gh-copilot',
    name: 'GH-COPILOT',
    tag: 'SECOND BUILD // 002',
    description:
      'A fresh terminal-style task queue, built from scratch. Add, strike, filter and purge — all held in memory only.',
    accent: 'magenta',
  },
]

export default function App() {
  return (
    <main className="hub">
      <header className="hub__header">
        <p className="hub__eyebrow">SELECT SYSTEM // NO DATA LEAVES THE MACHINE</p>
        <h1 className="hub__title">
          LM<span className="hub__slash">//</span>BIONIC
        </h1>
        <p className="hub__subtitle">Two cyberpunk todo apps. One hub. No persistence.</p>
      </header>

      <section className="hub__grid" aria-label="Applications">
        {APPS.map((app) => (
          <ElectricBorder
            key={app.slug}
            className={`app-card app-card--${app.accent}`}
            color={app.accent === 'cyan' ? '#22d3ee' : '#f0abfc'}
            glowColor={app.accent === 'cyan' ? '#7df9ff' : '#f9a8d4'}
            borderRadius={8}
            thickness={2}
            strands={3}
            arcs={1}
            flicker={0.5}
          >
            <div className="app-card__inner">
              <p className="app-card__tag">{app.tag}</p>
              <h2 className="app-card__name">{app.name}</h2>
              <p className="app-card__description">{app.description}</p>
              <a className="app-card__button" href={`./${app.slug}/`}>
                ENTER {app.name}
              </a>
            </div>
          </ElectricBorder>
        ))}
      </section>

      <footer className="hub__footer">STATE IS VOLATILE BY DESIGN — RELOAD TO WIPE THE DECK</footer>
    </main>
  )
}