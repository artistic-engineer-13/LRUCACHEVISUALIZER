import PanelCard from './PanelCard'

const TYPE_STYLE = {
  PUT: 'bg-blue-50 text-blue-700 border-blue-200',
  GET: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  EVICT: 'bg-rose-50 text-rose-700 border-rose-200',
  RESET: 'bg-amber-50 text-amber-700 border-amber-200',
  CAPACITY: 'bg-violet-50 text-violet-700 border-violet-200',
  INIT: 'bg-slate-50 text-slate-700 border-slate-200',
}

function OperationHistoryPanel({ history }) {
  return (
    <PanelCard title="Operation History" badge="Recent Events">
      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
          >
            <p className="text-sm font-medium text-slate-700">{item.text}</p>
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${TYPE_STYLE[item.type] ?? TYPE_STYLE.INIT}`}
            >
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </PanelCard>
  )
}

export default OperationHistoryPanel
