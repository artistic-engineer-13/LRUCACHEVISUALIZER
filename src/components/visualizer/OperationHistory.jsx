import PanelCard from './PanelCard'

const TYPE_STYLE = {
  PUT: 'bg-blue-50 text-blue-700 border-blue-200',
  GET: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  EVICT: 'bg-rose-50 text-rose-700 border-rose-200',
  RESET: 'bg-amber-50 text-amber-700 border-amber-200',
  CAPACITY: 'bg-violet-50 text-violet-700 border-violet-200',
  INIT: 'bg-slate-50 text-slate-700 border-slate-200',
}

function OperationHistory({ history, title = 'Operation History', badge = 'Recent Events' }) {
  return (
    <PanelCard title={title} badge={badge}>
      <div className="space-y-2">
        {history.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-50 to-white p-5 text-sm text-slate-600">
            No operations yet.
          </div>
        ) : null}

        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-100/80"
          >
            <p className="truncate pr-3 text-sm font-medium text-slate-700">{item.text}</p>
            <span
              className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${TYPE_STYLE[item.type] ?? TYPE_STYLE.INIT}`}
            >
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </PanelCard>
  )
}

export default OperationHistory
