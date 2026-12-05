import { useState } from 'react'

/**
 * Counter component with + and - buttons.
 * Hides the count initially and reveals it after the first interaction.
 */
function Counter() {
  const [count, setCount] = useState(0)
  const [showCount, setShowCount] = useState(false)

  const updateCount = (delta) => {
    setCount((prev) => prev + delta)
    setShowCount(true)
  }

  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-white">Counter</h2>
        <p className="mt-1 text-sm text-slate-400">
          Click <span className="font-mono text-slate-200">+</span> or{' '}
          <span className="font-mono text-slate-200">-</span> to reveal the count
        </p>
      </div>

      {showCount && (
        <div
          aria-live="polite"
          className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-8 py-3 text-4xl font-bold tabular-nums text-sky-300"
        >
          {count}
        </div>
      )}

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Decrement count"
          onClick={() => updateCount(-1)}
          className="flex h-12 w-16 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-2xl font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
        >
          -
        </button>
        <button
          type="button"
          aria-label="Increment count"
          onClick={() => updateCount(1)}
          className="flex h-12 w-16 items-center justify-center rounded-lg bg-sky-500 text-2xl font-semibold text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  )
}

export default Counter
