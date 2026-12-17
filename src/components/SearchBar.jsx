import { useState, useEffect } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { searchCities } from '../services/weatherApi'

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const q = query.trim()
    setError('')
    if (q.length < 2) { setResults([]); return }
    const ctrl = new AbortController()
    const t = setTimeout(async () => {
      setLoading(true)
      try {
        const found = await searchCities(q, ctrl.signal)
        setResults(found)
        if (!found.length) setError(`No locations found for "${q}". Check the spelling or try a nearby city.`)
      } catch (e) {
        if (e.name !== 'AbortError') { setResults([]); setError('Search failed. Check your connection and try again.') }
      } finally { setLoading(false) }
    }, 350)
    return () => { clearTimeout(t); ctrl.abort() }
  }, [query])

  const pick = (loc) => { onSelect(loc); setQuery(''); setResults([]) }

  return (
    <div className="relative">
      <label className="sr-only" htmlFor="city">Search city</label>
      <div className="flex items-center gap-3 rounded-full border border-white/25 bg-black/25 px-5 py-3 backdrop-blur-md focus-within:border-white">
        {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
        <input id="city" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search any city in the world"
          className="w-full bg-transparent text-lg outline-none placeholder:text-white/60" autoComplete="off" />
      </div>
      {(results.length > 0 || error) && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900/95 shadow-xl backdrop-blur-md">
          {error && <li className="px-5 py-3 text-sm text-amber-200">{error}</li>}
          {results.map((r) => (
            <li key={r.id}>
              <button onClick={() => pick(r)} className="flex w-full items-center justify-between px-5 py-3 text-left hover:bg-white/10">
                <span><b>{r.name}</b>, {[r.region, r.country].filter(Boolean).join(', ')}</span>
                <span className="text-xs text-white/60">{r.latitude.toFixed(2)}, {r.longitude.toFixed(2)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
