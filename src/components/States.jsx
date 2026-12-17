import { AlertTriangle } from 'lucide-react'

export function Skeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading weather">
      <div className="h-40 rounded-2xl bg-white/15" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="h-20 rounded-2xl bg-white/15" />)}</div>
      <div className="h-44 rounded-2xl bg-white/15" />
      <div className="h-64 rounded-2xl bg-white/15" />
    </div>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 py-10 text-center">
      <AlertTriangle size={36} />
      <p>{message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
    </div>
  )
}
