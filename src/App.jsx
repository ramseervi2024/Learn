import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Vite + React + Tailwind CSS
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to build
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Your React application is configured with Vite and Tailwind CSS v4. Edit{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-sky-300">
            src/App.jsx
          </code>{' '}
          and save to see instant updates.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setCount((prev) => prev + 1)}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
          >
            Count is {count}
          </button>

          {count > 0 && (
            <button
              type="button"
              onClick={() => setCount(0)}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-800 pt-6 sm:grid-cols-2">
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 transition hover:border-slate-700 hover:bg-slate-800/60"
          >
            <div className="text-sm font-semibold text-white">React Docs</div>
            <div className="mt-1 text-xs text-slate-400">
              Components, hooks, and API reference
            </div>
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 transition hover:border-slate-700 hover:bg-slate-800/60"
          >
            <div className="text-sm font-semibold text-white">Tailwind CSS</div>
            <div className="mt-1 text-xs text-slate-400">
              Utility-first styling and theme tokens
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
