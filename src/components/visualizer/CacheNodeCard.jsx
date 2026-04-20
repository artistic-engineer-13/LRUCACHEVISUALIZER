function CacheNodeCard({ node, index, isHead, isTail }) {
  const label = isHead ? 'MRU' : isTail ? 'LRU' : `Node ${index + 1}`
  const accentClass = isHead
    ? 'border-emerald-200 bg-emerald-50/40'
    : isTail
      ? 'border-amber-200 bg-amber-50/40'
      : 'border-slate-200 bg-white'

  return (
    <article
      className={`min-w-36 rounded-xl border p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${accentClass}`}
    >
      <p className="text-[11px] uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">Key: {node.key}</p>
      <p className="text-sm text-slate-600">Value: {node.value}</p>
    </article>
  )
}

export default CacheNodeCard
