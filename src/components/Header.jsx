import { LocateFixed, CloudSun } from 'lucide-react'

export default function Header({ unit, onUnit, onLocate, locating }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="flex items-center gap-2 text-2xl font-bold"><CloudSun /> Smart Weather</h1>
      <nav className="flex items-center gap-2" aria-label="Controls">
        <button className="btn" onClick={onLocate} disabled={locating}>
          <LocateFixed size={16} /> {locating ? 'Locating…' : 'Use my location'}
        </button>
        <div className="flex overflow-hidden rounded-full border border-white/25" role="group" aria-label="Temperature unit">
          {['C', 'F'].map((u) => (
            <button key={u} onClick={() => onUnit(u)} aria-pressed={unit === u}
              className={`px-3 py-2 text-sm transition ${unit === u ? 'bg-white text-slate-900 font-semibold' : 'hover:bg-white/20'}`}>
              °{u}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
