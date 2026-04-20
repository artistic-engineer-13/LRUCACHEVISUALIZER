import { ArrowRight } from 'lucide-react'
import PanelCard from './PanelCard'

function CacheVisualizationPanel({ nodes }) {
  return (
    <PanelCard title="Cache Visualization Panel" badge="Doubly Linked List" className="xl:col-span-2">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            Head: Most Recently Used
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            Tail: Least Recently Used
          </span>
        </div>

        {nodes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
            Cache is empty. Add entries with PUT to visualize node movement.
          </div>
        ) : (
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex min-w-full items-center gap-2">
              {nodes.map((node, index) => (
                <div key={node.key} className="inline-flex items-center gap-2">
                  <article className="min-w-32 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      {index === 0 ? 'MRU' : index === nodes.length - 1 ? 'LRU' : `Node ${index + 1}`}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">Key: {node.key}</p>
                    <p className="text-sm text-slate-600">Value: {node.value}</p>
                  </article>
                  {index < nodes.length - 1 ? (
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500">
                      <ArrowRight size={14} />
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PanelCard>
  )
}

export default CacheVisualizationPanel
