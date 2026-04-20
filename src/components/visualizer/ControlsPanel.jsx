import { Play, RotateCcw, Search, Upload } from 'lucide-react'
import PanelCard from './PanelCard'

function ControlsPanel({
  capacity,
  onCapacityChange,
  onCapacityCommit,
  keyInput,
  onKeyInputChange,
  valueInput,
  onValueInputChange,
  onPut,
  onGet,
  onReset,
  onLoadSample,
  canPut,
  canGet,
}) {
  return (
    <PanelCard title="Controls Panel" badge="Interactive">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-slate-500">
            Cache Capacity
          </span>
          <input
            value={capacity}
            onChange={(event) => onCapacityChange(event.target.value)}
            onBlur={() => onCapacityCommit?.()}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onCapacityCommit?.()
              }
            }}
            type="number"
            min={1}
            max={25}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none ring-slate-900/10 transition-all duration-200 focus:border-slate-400 focus:ring"
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-slate-500">Key</span>
          <input
            value={keyInput}
            onChange={(event) => onKeyInputChange(event.target.value)}
            placeholder="e.g. 1"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none ring-slate-900/10 transition-all duration-200 focus:border-slate-400 focus:ring"
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-slate-500">Value</span>
          <input
            value={valueInput}
            onChange={(event) => onValueInputChange(event.target.value)}
            placeholder="e.g. 10"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none ring-slate-900/10 transition-all duration-200 focus:border-slate-400 focus:ring"
          />
        </label>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Tip: commit capacity with Enter or blur. Use PUT to insert/update and GET to promote key
        recency.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={onPut}
          disabled={!canPut}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <Upload size={15} />
          PUT
        </button>
        <button
          type="button"
          onClick={onGet}
          disabled={!canGet}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <Search size={15} />
          GET
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
        >
          <RotateCcw size={15} />
          RESET
        </button>
        <button
          type="button"
          onClick={onLoadSample}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-sm"
        >
          <Play size={15} />
          LOAD SAMPLE
        </button>
      </div>
    </PanelCard>
  )
}

export default ControlsPanel
