import { X, Star } from 'lucide-react'

export default function Favourites({ favourites, activeId, onSelect, onRemove }) {
  return (
    <section className="card" aria-label="Favourite cities">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><Star size={18} /> Favourites</h2>
      {favourites.length === 0 ? (
        <p className="text-sm text-white/70">No saved cities yet. Tap the star next to a city name to save it.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {favourites.map((f) => (
            <li key={f.id} className={`flex items-center rounded-full border text-sm ${f.id === activeId ? 'border-white bg-white/25' : 'border-white/25 bg-white/10'}`}>
              <button onClick={() => onSelect(f)} className="py-2 pl-4 pr-2">{f.name}{f.country ? `, ${f.country}` : ''}</button>
              <button onClick={() => onRemove(f.id)} aria-label={`Remove ${f.name}`} className="rounded-full p-2 hover:bg-white/20"><X size={14} /></button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
